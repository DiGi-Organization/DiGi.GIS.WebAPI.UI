/**
 * The 2D dot map two pages draw with: the typology area view (typology-map.js) and the results map of a workflow
 * (results-map.js). An outline and one dot per building, without a map service or a library.
 *
 * One SVG with a 500x500 viewBox, fitted once from the outline's bounding box (y flipped), scaled by the browser
 * through preserveAspectRatio - so a resize is a refit with no script. The wheel zooms the viewBox about the
 * pointer, a drag pans it and a double click fits the outline again; the buttons in the corner do the same without a
 * wheel. The dots and the rings keep a readable size through the --<prefix>-point-scale custom property the CSS radii
 * follow. A page may hand over outlines around the area too: they are drawn faintly and the view can be widened to
 * them, while the fit stays the area's.
 *
 * Dots are grouped in one <g> per group key the page chooses. Above canvasThreshold dots they are drawn on a
 * <canvas> beneath the SVG instead of one <circle> each (155 307 elements for county 1465 made painting and hover
 * slow): the <g> groups stay in the SVG, empty, so the page styles them the same way in both modes, and the canvas
 * draws each group's dots in the group's computed fill and opacity - a group with no fill is drawn as hollow dots in
 * its stroke, and --<prefix>-point-group-scale on a group enlarges its dots in both modes. The pointer is then resolved through a uniform grid over the projected positions, since there is no
 * element to hit.
 *
 * The page names every CSS class through its prefix: <prefix>-outline, <prefix>-outline-context, <prefix>-point,
 * <prefix>-map-canvas, <prefix>-viewport-canvas, <prefix>-map-panning. The buttons are .dot-map-zoom on every page.
 * Classic script, no imports.
 */
const digiDotMap = (function () {
    'use strict';

    const svgNamespace = 'http://www.w3.org/2000/svg';

    // The fit of administrative.js: a 500-unit canvas, the outline scaled into 450 with a 25 margin.
    const canvasSize = 500;
    const padding = 25;
    // Small on purpose: a county fits ~40 km into the canvas, so one unit is tens of metres and dots of a
    // town centre overlap whatever the radius; the browser scales them with the panel.
    const pointRadius = 0.7;
    const markerRadius = 4;

    // Wheel zoom: one notch scales the view by this factor, up to zoomMaximum times the fit (a county's 40 km
    // becomes ~150 m across the viewport); below the fit there is nothing to see, so 1 is the floor. A drag
    // shorter than dragThreshold pixels is a click, not a pan.
    const zoomStep = 1.25;
    // A press of a zoom button goes further than one notch of the wheel.
    const zoomStepButton = 2;
    const zoomMaximum = 256;
    const dragThreshold = 3;

    // Above this many dots the layer is a canvas rather than SVG circles: 33k circles paint and hit-test fine,
    // 155k do not.
    const defaultCanvasThreshold = 50000;
    // The canvas has no element to hit, so a dot counts as under the pointer within its drawn radius plus
    // this many CSS pixels; the grid cell is in viewBox units.
    const hitTolerance = 3;
    const gridCellSize = 2;

    function createElement(tag) {
        return document.createElementNS(svgNamespace, tag);
    }

    /**
     * Wires one dot map onto the page's elements.
     *
     * @param {Object} options
     * @param {SVGSVGElement} options.svg - The map, with viewBox "0 0 500 500".
     * @param {HTMLElement} options.viewport - The element around the map; the canvas is inserted into it, before the SVG.
     * @param {SVGGElement} options.outlineLayer
     * @param {SVGGElement} options.pointsLayer
     * @param {SVGGElement} options.markerLayer
     * @param {HTMLElement} [options.label] - The hover label.
     * @param {string} options.prefix - The CSS class prefix of the page.
     * @param {function(number): *} options.groupKeyOf - The group of a dot, by its index.
     * @param {function(*): SVGGElement} options.createGroup - A new, empty <g> for a group key, carrying its styling.
     * @param {function(*[]): *[]} options.orderGroups - The group keys in paint order.
     * @param {string} [options.dimmedClass] - A group class drawn at the opacity the stylesheet gives it.
     * @param {function(): number} [options.canvasThreshold]
     * @param {function(number): boolean} [options.isShown] - False leaves a dot out of the map; asked again on every regroup.
     * @param {function(number): string} [options.labelText] - The hover label of a dot.
     * @param {function(number)} [options.onClick] - A click on a dot.
     * @returns {Object} The map.
     */
    function create(options) {
        const svg = options.svg;
        const viewport = options.viewport;
        const prefix = options.prefix;

        let scaleParameters = null;
        // The plan coordinates of the dots, projected positions in viewBox units, and then either one <circle>
        // per dot (SVG mode) or the dot indices of each group and a hit-test grid (canvas mode).
        let points = null;
        let canvasMode = false;
        let projectedX = null;
        let projectedY = null;
        let circles = null;
        let groupMembers = new Map();
        let grid = null;
        let canvas = null;
        let drawRequested = false;
        let dimmedOpacity = null;
        let rings = [];

        // The viewBox: the fit is (0, 0, 500, 500); zooming narrows it, panning moves it, both within the canvas.
        let view = { x: 0, y: 0, size: canvasSize };
        // The square the view stays in: the canvas, or a wider one that holds the outlines around the area too.
        let extent = { x: 0, y: 0, size: canvasSize };
        // How much the most enlarged group enlarges its dots; the hit test of the canvas mode reaches as far.
        let groupScale_Maximum = 1;

        function isShown(index) {
            return !options.isShown || options.isShown(index);
        }

        function project(x, y) {
            return {
                x: (x - scaleParameters.minX) * scaleParameters.scale + padding,
                y: canvasSize - ((y - scaleParameters.minY) * scaleParameters.scale + padding)
            };
        }

        // ----- zoom buttons -----

        // In the viewport's corner, once there is something to zoom.
        const controls = document.createElement('div');
        controls.className = 'dot-map-zoom';
        controls.setAttribute('role', 'group');
        controls.setAttribute('aria-label', 'Map zoom');
        controls.hidden = true;
        const buttonIn = createButton('Zoom in', 'M12 5v14M5 12h14', function () { zoomButton(zoomStepButton); });
        const buttonOut = createButton('Zoom out', 'M5 12h14', function () { zoomButton(1 / zoomStepButton); });
        controls.append(buttonIn, buttonOut, createButton('Fit the area', 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5', function () { resetView(); }));
        viewport.appendChild(controls);

        function createButton(name, path, onClick) {
            const button = document.createElement('button');
            button.type = 'button';
            button.title = name;
            button.setAttribute('aria-label', name);
            const icon = createElement('svg');
            const attributes = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' };
            Object.keys(attributes).forEach(function (key) { icon.setAttribute(key, attributes[key]); });
            const shape = createElement('path');
            shape.setAttribute('d', path);
            icon.appendChild(shape);
            button.appendChild(icon);
            button.addEventListener('click', onClick);
            return button;
        }

        // ----- outline -----

        // The fit and the outline polygons; each outline is a flat list x0, y0, x1, y1... in plan coordinates. The
        // optional context outlines lie around the area: drawn faintly, not fitted. False when there is nothing to fit.
        function setOutline(outlines, outlines_Context) {
            const layer = options.outlineLayer;
            if (!layer || !Array.isArray(outlines) || outlines.length === 0) {
                return false;
            }

            // Bounding box of every outline, computed once; every later projection (the dots, the rings) uses it.
            let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
            for (let i = 0; i < outlines.length; i++) {
                const coordinates = outlines[i];
                for (let j = 0; j + 1 < coordinates.length; j += 2) {
                    const x = coordinates[j];
                    const y = coordinates[j + 1];
                    if (x < minX) { minX = x; }
                    if (x > maxX) { maxX = x; }
                    if (y < minY) { minY = y; }
                    if (y > maxY) { maxY = y; }
                }
            }
            if (!isFinite(minX) || !isFinite(minY) || maxX - minX <= 0 || maxY - minY <= 0) {
                return false;
            }

            const scale = Math.min((canvasSize - 2 * padding) / (maxX - minX), (canvasSize - 2 * padding) / (maxY - minY));
            scaleParameters = { minX: minX, minY: minY, scale: scale };

            const fragment = document.createDocumentFragment();
            const context = Array.isArray(outlines_Context) ? outlines_Context : [];
            setExtent(context);
            appendOutlines(fragment, context, prefix + '-outline-context');
            appendOutlines(fragment, outlines, prefix + '-outline');
            layer.replaceChildren(fragment);
            controls.hidden = false;
            resetView();
            return true;
        }

        function appendOutlines(fragment, outlines, className) {
            for (let i = 0; i < outlines.length; i++) {
                const coordinates = outlines[i];
                if (coordinates.length < 4) {
                    continue;
                }
                const vertices = [];
                for (let j = 0; j + 1 < coordinates.length; j += 2) {
                    const point = project(coordinates[j], coordinates[j + 1]);
                    vertices.push(point.x.toFixed(2) + ',' + point.y.toFixed(2));
                }
                const polygon = createElement('polygon');
                polygon.setAttribute('class', className);
                polygon.setAttribute('points', vertices.join(' '));
                fragment.appendChild(polygon);
            }
        }

        // The smallest square around the canvas and the context outlines with their margin.
        function setExtent(outlines) {
            let minX = 0, maxX = canvasSize, minY = 0, maxY = canvasSize;
            for (let i = 0; i < outlines.length; i++) {
                for (let j = 0; j + 1 < outlines[i].length; j += 2) {
                    const point = project(outlines[i][j], outlines[i][j + 1]);
                    minX = Math.min(minX, point.x - padding);
                    maxX = Math.max(maxX, point.x + padding);
                    minY = Math.min(minY, point.y - padding);
                    maxY = Math.max(maxY, point.y + padding);
                }
            }
            const size = Math.max(maxX - minX, maxY - minY);
            extent = { x: (minX + maxX - size) / 2, y: (minY + maxY - size) / 2, size: size };
        }

        // ----- dots -----

        // Builds the dot layer for points ({x, y} in plan coordinates); the outline must have been set, and a new
        // outline needs the points set again, as a new fit moves every dot.
        function setPoints(items) {
            const layer = options.pointsLayer;
            if (!layer || scaleParameters === null || !Array.isArray(items)) {
                return;
            }

            points = items;
            const count = items.length;
            projectedX = new Float64Array(count);
            projectedY = new Float64Array(count);
            for (let i = 0; i < count; i++) {
                const point = project(items[i].x, items[i].y);
                projectedX[i] = point.x;
                projectedY[i] = point.y;
            }

            const threshold = options.canvasThreshold ? options.canvasThreshold() : defaultCanvasThreshold;
            canvasMode = count > threshold;
            circles = null;
            grid = null;
            if (canvasMode) {
                buildGrid();
                ensureCanvas();
            } else {
                circles = new Array(count);
                for (let i = 0; i < count; i++) {
                    const circle = createElement('circle');
                    circle.setAttribute('class', prefix + '-point');
                    circle.setAttribute('cx', projectedX[i].toFixed(2));
                    circle.setAttribute('cy', projectedY[i].toFixed(2));
                    circle.setAttribute('r', pointRadius);
                    circle.setAttribute('data-i', i);
                    circles[i] = circle;
                }
            }

            viewport.classList.toggle(prefix + '-viewport-canvas', canvasMode);

            regroup();
        }

        // Forgets the dots, so the next regroup draws nothing until the points are set again.
        function clearPoints() {
            points = null;
            groupMembers = new Map();
        }

        // Files every dot under the group of its current key. SVG mode moves the existing circles into the new
        // groups - appendChild moves a node - while the groups are detached, so the page takes one insertion;
        // canvas mode lists the dot indices per group and leaves the groups empty.
        function regroup() {
            const layer = options.pointsLayer;
            if (!layer || points === null) {
                return;
            }

            layer.replaceChildren();

            const groups = new Map();
            groupMembers = new Map();
            for (let i = 0; i < points.length; i++) {
                if (!isShown(i)) {
                    continue;
                }

                const groupKey = options.groupKeyOf(i);
                let group = groups.get(groupKey);
                if (group === undefined) {
                    group = options.createGroup(groupKey);
                    groups.set(groupKey, group);
                    groupMembers.set(group, []);
                }

                if (canvasMode) {
                    groupMembers.get(group).push(i);
                } else {
                    group.appendChild(circles[i]);
                }
            }

            const fragment = document.createDocumentFragment();
            const groupKeys = options.orderGroups(Array.from(groups.keys()));
            for (let i = 0; i < groupKeys.length; i++) {
                fragment.appendChild(groups.get(groupKeys[i]));
            }
            layer.replaceChildren(fragment);

            requestDraw();
        }

        // A uniform grid over the projected positions in compressed rows: cell c holds items[starts[c]] up to
        // items[starts[c + 1]]. Built with the projection, so a hit test reads a handful of cells.
        function buildGrid() {
            const columns = Math.ceil(canvasSize / gridCellSize);
            const cellCount = columns * columns;
            const count = projectedX.length;
            const cells = new Int32Array(count);
            const starts = new Int32Array(cellCount + 1);
            for (let i = 0; i < count; i++) {
                const column = Math.min(columns - 1, Math.max(0, Math.floor(projectedX[i] / gridCellSize)));
                const row = Math.min(columns - 1, Math.max(0, Math.floor(projectedY[i] / gridCellSize)));
                cells[i] = row * columns + column;
                starts[cells[i] + 1]++;
            }
            for (let c = 0; c < cellCount; c++) {
                starts[c + 1] += starts[c];
            }
            const fill = starts.slice(0, cellCount);
            const items = new Int32Array(count);
            for (let i = 0; i < count; i++) {
                items[fill[cells[i]]++] = i;
            }
            grid = { columns: columns, starts: starts, items: items };
        }

        // The canvas sits beneath the SVG in the viewport, so the outline, the rings and every pointer event stay
        // the SVG's; the viewport's <prefix>-viewport-canvas class shows it.
        function ensureCanvas() {
            if (canvas !== null) {
                return;
            }
            canvas = document.createElement('canvas');
            canvas.className = prefix + '-map-canvas';
            canvas.setAttribute('aria-hidden', 'true');
            viewport.insertBefore(canvas, svg);
        }

        function pointScale() {
            return 1 / Math.sqrt(canvasSize / view.size);
        }

        // The opacity of a dimmed group, read from the stylesheet once through a probe without the transition, so
        // the canvas matches the SVG without restating the CSS value.
        function dimmedOpacityValue() {
            if (dimmedOpacity === null) {
                const layer = options.pointsLayer;
                dimmedOpacity = 0.15;
                const probe = createElement('g');
                probe.setAttribute('class', prefix + '-point-group ' + options.dimmedClass);
                probe.style.transition = 'none';
                layer.appendChild(probe);
                const value = parseFloat(getComputedStyle(probe).opacity);
                probe.remove();
                if (isFinite(value)) {
                    dimmedOpacity = value;
                }
            }
            return dimmedOpacity;
        }

        // Coalesces the redraws of a wheel burst, a pan or a resize into one per frame.
        function requestDraw() {
            if (canvas === null || drawRequested) {
                return;
            }
            drawRequested = true;
            requestAnimationFrame(draw);
        }

        // Draws the canvas layer: every group in the SVG's order, in its computed fill (or stroke, for a hollow
        // group), at full or dimmed opacity by its class, each group's dots one path. The viewBox-to-pixel mapping
        // is the SVG's own screen transform, so the letterboxing of preserveAspectRatio and every zoom and pan are
        // followed exactly. In SVG mode the canvas is only cleared.
        function draw() {
            drawRequested = false;
            if (canvas === null) {
                return;
            }

            const width = canvas.clientWidth;
            const height = canvas.clientHeight;
            const ratio = window.devicePixelRatio || 1;
            const width_Backing = Math.max(1, Math.round(width * ratio));
            const height_Backing = Math.max(1, Math.round(height * ratio));
            if (canvas.width !== width_Backing || canvas.height !== height_Backing) {
                canvas.width = width_Backing;
                canvas.height = height_Backing;
            }

            const context = canvas.getContext('2d');
            context.setTransform(1, 0, 0, 1, 0, 0);
            context.clearRect(0, 0, canvas.width, canvas.height);

            if (!canvasMode || points === null) {
                return;
            }
            const matrix = svg.getScreenCTM();
            if (matrix === null) {
                return;
            }

            const bounds = canvas.getBoundingClientRect();
            const offsetX = matrix.e - bounds.left;
            const offsetY = matrix.f - bounds.top;
            const radius = Math.max(0.5, pointRadius * pointScale() * matrix.a);

            context.setTransform(ratio, 0, 0, ratio, 0, 0);
            const groups = options.pointsLayer.children;
            groupScale_Maximum = 1;
            for (let g = 0; g < groups.length; g++) {
                const group = groups[g];
                const members = groupMembers.get(group);
                if (members === undefined || members.length === 0) {
                    continue;
                }

                const style = getComputedStyle(group);
                const isHollow = style.fill === 'none';
                const groupScale = parseFloat(style.getPropertyValue('--' + prefix + '-point-group-scale')) || 1;
                groupScale_Maximum = Math.max(groupScale_Maximum, groupScale);
                // A hollow dot is drawn a little wider, so its ring still shows a hole when the map is small.
                const radius_Group = isHollow ? Math.max(1.6, radius * 1.25) : radius * groupScale;
                context.fillStyle = style.fill;
                context.strokeStyle = style.stroke;
                context.lineWidth = isHollow ? Math.max(0.7, radius_Group * 0.3) : parseFloat(style.strokeWidth) || 1;
                context.globalAlpha = options.dimmedClass && group.classList.contains(options.dimmedClass) ? dimmedOpacityValue() : 1;
                context.beginPath();
                for (let m = 0; m < members.length; m++) {
                    const i = members[m];
                    const x = matrix.a * projectedX[i] + offsetX;
                    const y = matrix.d * projectedY[i] + offsetY;
                    if (x < -radius_Group || y < -radius_Group || x > width + radius_Group || y > height + radius_Group) {
                        continue;
                    }
                    context.moveTo(x + radius_Group, y);
                    context.arc(x, y, radius_Group, 0, 2 * Math.PI);
                }
                if (isHollow) {
                    context.stroke();
                } else {
                    context.fill();
                    if (style.stroke !== 'none') {
                        context.stroke();
                    }
                }
            }
            context.globalAlpha = 1;
        }

        // The dot index nearest the client position within the drawn radius plus hitTolerance pixels, or -1.
        function indexAt(clientX, clientY) {
            if (!canvasMode || grid === null) {
                return -1;
            }
            const matrix = svg.getScreenCTM();
            const point = userPoint(clientX, clientY);
            if (matrix === null || point === null || matrix.a <= 0) {
                return -1;
            }

            const reach = (pointRadius * pointScale() * groupScale_Maximum * matrix.a + hitTolerance) / matrix.a;
            const columns = grid.columns;
            const column_Min = Math.max(0, Math.floor((point.x - reach) / gridCellSize));
            const column_Max = Math.min(columns - 1, Math.floor((point.x + reach) / gridCellSize));
            const row_Min = Math.max(0, Math.floor((point.y - reach) / gridCellSize));
            const row_Max = Math.min(columns - 1, Math.floor((point.y + reach) / gridCellSize));

            let result = -1;
            let distance_Best = reach * reach;
            for (let row = row_Min; row <= row_Max; row++) {
                for (let column = column_Min; column <= column_Max; column++) {
                    const cell = row * columns + column;
                    for (let k = grid.starts[cell]; k < grid.starts[cell + 1]; k++) {
                        const i = grid.items[k];
                        const deltaX = projectedX[i] - point.x;
                        const deltaY = projectedY[i] - point.y;
                        const distance = deltaX * deltaX + deltaY * deltaY;
                        if (distance <= distance_Best && isShown(i)) {
                            distance_Best = distance;
                            result = i;
                        }
                    }
                }
            }
            return result;
        }

        // The dot under the pointer: the circle the event hit in SVG mode, the grid's nearest dot in canvas mode.
        function indexOfEvent(event) {
            if (points === null) {
                return -1;
            }
            if (canvasMode) {
                return indexAt(event.clientX, event.clientY);
            }
            const circle = event.target !== null && event.target.closest !== undefined ? event.target.closest('.' + prefix + '-point') : null;
            if (circle === null) {
                return -1;
            }
            const index = parseInt(circle.getAttribute('data-i'), 10);
            return index >= 0 && index < points.length ? index : -1;
        }

        // ----- rings -----

        // Rings around places of the map, painted above every dot: {x, y} in plan coordinates and a CSS class,
        // later ones over earlier ones.
        function setRings(items) {
            rings = Array.isArray(items) ? items : [];
            renderRings();
        }

        function renderRings() {
            const layer = options.markerLayer;
            if (!layer) {
                return;
            }
            const elements = [];
            if (scaleParameters !== null) {
                for (let i = 0; i < rings.length; i++) {
                    const point = project(rings[i].x, rings[i].y);
                    const ring = createElement('circle');
                    ring.setAttribute('class', rings[i].className);
                    ring.setAttribute('cx', point.x.toFixed(2));
                    ring.setAttribute('cy', point.y.toFixed(2));
                    ring.setAttribute('r', markerRadius);
                    elements.push(ring);
                }
            }
            layer.replaceChildren.apply(layer, elements);
        }

        // Centres the view on a place when the view is zoomed in and the place lies outside it - the zoom is kept.
        function panTo(x, y) {
            if (scaleParameters === null) {
                return;
            }
            const point = project(x, y);
            if (point.x < view.x || point.x > view.x + view.size || point.y < view.y || point.y > view.y + view.size) {
                view.x = point.x - view.size / 2;
                view.y = point.y - view.size / 2;
                clampView();
                applyView();
            }
        }

        // ----- viewport: wheel zoom, drag pan, double-click fit -----

        function applyView() {
            svg.setAttribute('viewBox', view.x.toFixed(3) + ' ' + view.y.toFixed(3) + ' ' + view.size.toFixed(3) + ' ' + view.size.toFixed(3));
            // The radius shrinks with the square root of the zoom: a dot grows on screen as the map expands, but far
            // slower than the map, so a town centre separates into buildings instead of one blob.
            svg.style.setProperty('--' + prefix + '-point-scale', pointScale().toFixed(4));
            // At the fit a finger on the map scrolls the page; zoomed in it pans the map.
            svg.style.touchAction = view.size < canvasSize ? 'none' : 'auto';
            // aria-disabled, not disabled: a button that reaches its end keeps the focus.
            buttonIn.setAttribute('aria-disabled', view.size <= canvasSize / zoomMaximum ? 'true' : 'false');
            buttonOut.setAttribute('aria-disabled', view.size >= extent.size ? 'true' : 'false');
            requestDraw();
        }

        function resetView() {
            view = { x: 0, y: 0, size: canvasSize };
            applyView();
        }

        // Keeps the view inside the extent, so the outline can never be panned out of sight.
        function clampView() {
            view.size = Math.min(extent.size, Math.max(canvasSize / zoomMaximum, view.size));
            view.x = Math.min(extent.x + extent.size - view.size, Math.max(extent.x, view.x));
            view.y = Math.min(extent.y + extent.size - view.size, Math.max(extent.y, view.y));
        }

        // The point under a client position in viewBox units, through the SVG's own screen transform (which
        // includes the letterboxing of preserveAspectRatio).
        function userPoint(clientX, clientY) {
            const matrix = svg.getScreenCTM();
            if (matrix === null) {
                return null;
            }
            return new DOMPoint(clientX, clientY).matrixTransform(matrix.inverse());
        }

        // Scales the view by the factor about the given client position: the map point under the pointer stays
        // under it, so the wheel zooms into what is looked at.
        function zoomAt(factor, clientX, clientY) {
            const anchor = userPoint(clientX, clientY);
            if (anchor === null) {
                return;
            }
            const size = Math.min(extent.size, Math.max(canvasSize / zoomMaximum, view.size / factor));
            const ratio = size / view.size;
            view = {
                x: anchor.x - (anchor.x - view.x) * ratio,
                y: anchor.y - (anchor.y - view.y) * ratio,
                size: size
            };
            clampView();
            applyView();
        }

        // The buttons zoom about the middle of the map.
        function zoomButton(factor) {
            const bounds = svg.getBoundingClientRect();
            zoomAt(factor, bounds.left + bounds.width / 2, bounds.top + bounds.height / 2);
        }

        // Set by a pan on release and consumed by the click that follows it.
        let suppressClick = false;

        svg.addEventListener('wheel', function (event) {
            event.preventDefault();
            zoomAt(event.deltaY < 0 ? zoomStep : 1 / zoomStep, event.clientX, event.clientY);
        }, { passive: false });

        svg.addEventListener('dblclick', function (event) {
            event.preventDefault();
            resetView();
        });

        // Pan: the primary button dragged on the map. A press that never travels dragThreshold pixels stays a
        // click (on a dot, or on nothing); one that does pans, and the click that follows the release is
        // swallowed so lifting the pointer over a dot does not select it.
        let drag = null;
        svg.addEventListener('pointerdown', function (event) {
            if (event.button !== 0 || view.size >= extent.size || (event.pointerType === 'touch' && view.size >= canvasSize)) {
                return;
            }
            drag = { pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, view: { x: view.x, y: view.y, size: view.size }, panning: false };
            svg.setPointerCapture(event.pointerId);
        });

        svg.addEventListener('pointermove', function (event) {
            if (drag === null || event.pointerId !== drag.pointerId) {
                return;
            }
            const deltaX = event.clientX - drag.startX;
            const deltaY = event.clientY - drag.startY;
            if (!drag.panning) {
                if (Math.abs(deltaX) < dragThreshold && Math.abs(deltaY) < dragThreshold) {
                    return;
                }
                drag.panning = true;
                svg.classList.add(prefix + '-map-panning');
            }
            const start = userPoint(drag.startX, drag.startY);
            const current = userPoint(event.clientX, event.clientY);
            if (start === null || current === null) {
                return;
            }
            view = { x: drag.view.x - (current.x - start.x), y: drag.view.y - (current.y - start.y), size: drag.view.size };
            clampView();
            applyView();
        });

        function endDrag(event) {
            if (drag === null || event.pointerId !== drag.pointerId) {
                return;
            }
            const panned = drag.panning;
            drag = null;
            svg.classList.remove(prefix + '-map-panning');
            if (svg.hasPointerCapture(event.pointerId)) {
                svg.releasePointerCapture(event.pointerId);
            }
            if (panned) {
                suppressClick = true;
            }
        }

        svg.addEventListener('pointerup', endDrag);
        svg.addEventListener('pointercancel', endDrag);

        // ----- hover label and clicks -----

        // The hover label of the 3D viewer: one positioned element in the viewport, shown while a dot is under
        // the pointer. The listeners sit on the SVG rather than on the dot layer, so the canvas mode - which has no
        // element per dot - resolves the pointer the same way (indexOfEvent).
        const label = options.label || null;

        svg.addEventListener('mousemove', function (event) {
            if (label === null || !options.labelText) {
                return;
            }
            const index = svg.classList.contains(prefix + '-map-panning') ? -1 : indexOfEvent(event);
            if (index === -1) {
                label.hidden = true;
                return;
            }
            const bounds = viewport.getBoundingClientRect();
            label.textContent = options.labelText(index);
            label.style.left = (event.clientX - bounds.left + 12) + 'px';
            label.style.top = (event.clientY - bounds.top + 12) + 'px';
            label.hidden = false;
        });

        svg.addEventListener('mouseleave', function () {
            if (label !== null) {
                label.hidden = true;
            }
        });

        svg.addEventListener('click', function (event) {
            if (suppressClick) {
                suppressClick = false;
                return;
            }
            const index = indexOfEvent(event);
            if (index !== -1 && options.onClick) {
                options.onClick(index);
            }
        });

        // A panel drag or toggle resizes the SVG with no script; the canvas has to follow it.
        if (typeof ResizeObserver !== 'undefined') {
            new ResizeObserver(requestDraw).observe(svg);
        }

        return {
            setOutline: setOutline,
            hasFit: function () { return scaleParameters !== null; },
            setPoints: setPoints,
            clearPoints: clearPoints,
            hasPoints: function () { return points !== null; },
            regroup: regroup,
            requestDraw: requestDraw,
            setRings: setRings,
            panTo: panTo,
            resetView: resetView
        };
    }

    return { create: create };
})();
