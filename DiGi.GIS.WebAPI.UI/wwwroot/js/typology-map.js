/**
 * Typology area view - center panel (issue #25): the administrative outline with every building of the
 * area drawn as a dot coloured by its solved typology, dimmed outside the tree selection.
 *
 * The map itself - the fit, the SVG and canvas layers, zoom, pan and hit-testing - is dot-map.js, shared with
 * the results map of a workflow (DiGi.GIS.WebAPI.UI#105). Buildings are dots only, never polygons: positions come
 * from the UI proxy of the area-scoped centroid endpoint (DiGi.GIS.WebAPI#34), joined with the solve DTO by
 * (reference, countyId) - a reference is unique only per county partition, and no building is filed under two
 * parts, so the key is exact in both directions (#53, B6).
 *
 * Dots are grouped in one <g> per typology path, plus one neutral group for buildings the typology could
 * not classify (or every building, while no definition is solved). Dimming toggles a class on the groups
 * - a class toggle per bucket rather than a style write per point - and the selected building is marked
 * by a ring in a top layer instead of reparenting a dot, so it stays emphasised and on top whatever the
 * dimming does.
 *
 * The dot layer is built once per page load, when the fit and the centroids are both known, and a solve
 * re-groups the existing dots instead of drawing them again (issue #52). The selection follows the left panel's
 * 'typology:selectionchange' event; a dot click reports 'typology:buildingselect' on document for the right panel
 * (#26). Shared helpers and event names come from typology-common.js and the map from dot-map.js, both loaded
 * first. Classic script, no imports.
 */
const digiTypologyMap = (function () {
    'use strict';

    const common = digiTypologyCommon;
    const element = common.element;
    const pathKey = common.pathKey;
    const buildingKey = common.buildingKey;

    const svgNamespace = 'http://www.w3.org/2000/svg';
    const dimmedClass = 'typology-point-dimmed';

    let centroids = null;
    let centroidsByKey = new Map();
    let centroidsFailed = false;
    let nodesByKey = new Map();
    let buildingsByKey = new Map();
    let selectedPath = null;
    let selectedBuildingKey = null;
    let representativeKey = null;

    // The map of the page, absent when the page has no viewport.
    const map = element('typology-map') === null || element('typology-viewport') === null ? null : digiDotMap.create({
        svg: element('typology-map'),
        viewport: element('typology-viewport'),
        outlineLayer: element('typology-map-outline'),
        pointsLayer: element('typology-map-points'),
        markerLayer: element('typology-map-marker'),
        label: element('typology-map-label'),
        prefix: 'typology',
        dimmedClass: dimmedClass,
        // The browser tests lower it through window.digiTypologyMapCanvasThreshold to compare the two modes on the
        // same area.
        canvasThreshold: function () { return typeof window.digiTypologyMapCanvasThreshold === 'number' ? window.digiTypologyMapCanvasThreshold : 50000; },
        groupKeyOf: groupKeyOf,
        createGroup: createGroup,
        orderGroups: orderGroups,
        labelText: function (index) { return centroids[index].reference || ''; },
        onClick: clickBuilding
    });

    // ----- helpers -----

    function colorOfPath(key) {
        const node = nodesByKey.get(key);
        return node === undefined ? common.unclassifiedColor : common.colorOf(node);
    }

    // The DTO entry of a dot, by (reference, countyId).
    function buildingOf(reference, countyId) {
        return buildingsByKey.get(buildingKey(reference, countyId));
    }

    // ----- status -----

    // The viewport's single status line: the placeholder until the outline draws, then only an empty or
    // unavailable-dots message over the outline.
    function showStatus(text) {
        const status = element('typology-viewport-empty');
        if (status === null) {
            return;
        }
        const paragraph = status.querySelector('p');
        if (paragraph !== null) {
            paragraph.textContent = text;
        }
        status.hidden = false;
    }

    function hideStatus() {
        const status = element('typology-viewport-empty');
        if (status !== null) {
            status.hidden = true;
        }
    }

    // ----- dots -----

    // The group a centroid belongs to: the path its DTO entry names, or null for the neutral group.
    function groupKeyOf(index) {
        const centroid = centroids[index];
        const building = buildingOf(centroid.reference, centroid.countyId);
        return building === undefined ? null : building.pathKey;
    }

    function createGroup(groupKey) {
        const group = document.createElementNS(svgNamespace, 'g');
        group.setAttribute('class', groupKey === null ? 'typology-point-group typology-point-unclassified' : 'typology-point-group');
        if (groupKey !== null) {
            group.setAttribute('data-path', groupKey);
            group.setAttribute('fill', colorOfPath(groupKey));
        }
        return group;
    }

    // The neutral group first so classified dots paint over it, then the buckets in path order so the paint order
    // (which colour wins where dots overlap) does not depend on the centroid row order.
    function orderGroups(groupKeys) {
        const result = groupKeys.filter(function (groupKey) { return groupKey !== null; }).sort();
        if (groupKeys.indexOf(null) !== -1) {
            result.unshift(null);
        }
        return result;
    }

    // Draws the dots once both the fit and the centroids are known; the DTO is optional. A later solve only
    // re-groups them (regroup).
    function buildPoints() {
        if (map === null || !map.hasFit() || centroids === null) {
            return;
        }
        map.setPoints(centroids);
        applyDimming();
        renderMarker();
    }

    function regroupPoints() {
        map.regroup();
        applyDimming();
        renderMarker();
    }

    // ----- selection -----

    function applyDimming() {
        const layer = element('typology-map-points');
        if (layer === null || map === null) {
            return;
        }
        const groups = layer.children;
        for (let i = 0; i < groups.length; i++) {
            const group = groups[i];
            const key = group.getAttribute('data-path');
            const dimmed = selectedPath !== null && (key === null || !common.isUnder(key, selectedPath));
            group.classList.toggle(dimmedClass, dimmed);
        }
        map.requestDraw();
    }

    function setSelection(path) {
        // The root ('') is the whole area: dimming exists to contrast a bucket against the rest, and the root
        // has no rest, so a root selection dims nothing - the neutral group included (issue #28).
        const key = path === null || path === undefined ? null : pathKey(path);
        selectedPath = key === '' ? null : key;
        applyDimming();
    }

    function renderMarker() {
        if (map === null) {
            return;
        }
        // The representative's ring first, so the selection ring paints over it when both mark one building.
        const rings = [];
        appendRing(representativeKey, 'typology-point-representative');
        appendRing(selectedBuildingKey, 'typology-point-marker');
        map.setRings(rings);

        function appendRing(key, className) {
            const entry = key === null ? null : pointOfKey(key);
            if (entry !== null) {
                rings.push({ x: entry.x, y: entry.y, className: className });
            }
        }
    }

    function pointOfKey(key) {
        if (centroids === null) {
            return null;
        }
        const centroid = centroidsByKey.get(key);
        if (centroid === undefined) {
            return null;
        }
        const building = buildingOf(centroid.reference, centroid.countyId);
        return { x: centroid.x, y: centroid.y, path: building === undefined ? null : building.path };
    }

    // Plan coordinates and typology path of a building, or null when the area carries no such dot.
    function pointOf(reference, countyId) {
        return pointOfKey(buildingKey(reference, countyId));
    }

    function selectBuilding(reference, countyId) {
        const key = buildingKey(reference, countyId);
        selectedBuildingKey = centroidsByKey.has(key) ? key : null;
        renderMarker();
    }

    function clearBuilding() {
        selectedBuildingKey = null;
        renderMarker();
    }

    // Marks a typology's representative with its own ring and, when the view is zoomed in and the building lies
    // outside it, pans the view to centre it - the zoom is kept.
    function setRepresentative(reference, countyId) {
        const key = buildingKey(reference, countyId);
        representativeKey = centroidsByKey.has(key) ? key : null;
        renderMarker();

        const entry = representativeKey === null ? null : pointOfKey(representativeKey);
        if (entry !== null && map !== null) {
            map.panTo(entry.x, entry.y);
        }
    }

    function clearRepresentative() {
        representativeKey = null;
        renderMarker();
    }

    // ----- clicks -----

    function clickBuilding(index) {
        const centroid = centroids[index];
        selectBuilding(centroid.reference, centroid.countyId);
        const entry = pointOf(centroid.reference, centroid.countyId);
        document.dispatchEvent(new CustomEvent(common.buildingSelectEventName, {
            detail: { reference: centroid.reference, countyId: centroid.countyId, path: entry === null ? null : entry.path }
        }));
    }

    // ----- data in (issue #27): the view owns the fetches; the map only receives the data it draws -----

    // An empty centroid list is a real empty area for every type: a Subdivision is answered by its polygon
    // (DiGi.GIS.PostgreSQL#75), the others by their subdivision children.
    function statusAfterCentroids() {
        if (centroidsFailed) {
            showStatus('Building positions are unavailable.');
        } else if (centroids !== null && centroids.length === 0) {
            showStatus('The area has no buildings to draw.');
        }
    }

    // The outline draws on arrival; the dots draw once both the fit and the centroids are in. A failed
    // outline leaves the placeholder standing (there is no fit to draw dots into).
    function setOutline(outlines) {
        if (map !== null && map.setOutline(outlines)) {
            hideStatus();
            statusAfterCentroids();
            // A new fit moves every dot, so the layer is built again.
            buildPoints();
        } else {
            showStatus('The area outline is unavailable.');
        }
    }

    // A failed or missing centroid fetch arrives as null: the unavailable line stands until a solve can
    // colour the dots.
    function setCentroids(items) {
        if (!Array.isArray(items)) {
            centroidsFailed = true;
            centroids = null;
        } else {
            centroids = items;
            centroidsByKey = new Map();
            for (let i = 0; i < items.length; i++) {
                centroidsByKey.set(buildingKey(items[i].reference, items[i].countyId), items[i]);
            }
        }
        if (map === null) {
            return;
        }
        map.clearPoints();
        if (map.hasFit()) {
            statusAfterCentroids();
            buildPoints();
        }
    }

    // The solve DTO: indexes the tree by path and the buildings by (reference, countyId), then re-groups
    // the dots in their colours if they are already drawn; otherwise they draw coloured on arrival.
    function render(model) {
        nodesByKey = new Map();
        buildingsByKey = new Map();
        if (model !== null && model !== undefined) {
            nodesByKey = common.indexNodes(model.root);
            const buildings = Array.isArray(model.buildings) ? model.buildings : [];
            for (let i = 0; i < buildings.length; i++) {
                const building = buildings[i];
                const entry = { path: building.path, pathKey: pathKey(building.path) };
                buildingsByKey.set(buildingKey(building.reference, building.countyId), entry);
            }
        }

        // The dots exist already: a solve only moves them between groups (issue #52).
        if (map !== null && map.hasPoints()) {
            regroupPoints();
        } else {
            buildPoints();
        }
    }

    document.addEventListener(common.selectionEventName, function (event) {
        setSelection(event.detail !== null && event.detail !== undefined ? event.detail.path : null);
    });

    return {
        setOutline: setOutline,
        resetView: function () {
            if (map !== null) {
                map.resetView();
            }
        },
        setCentroids: setCentroids,
        render: render,
        setSelection: setSelection,
        selectBuilding: selectBuilding,
        clearBuilding: clearBuilding,
        setRepresentative: setRepresentative,
        clearRepresentative: clearRepresentative,
        pointOf: pointOf
    };
})();
