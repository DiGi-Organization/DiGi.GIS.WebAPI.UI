/**
 * The results map of one DiGi Node workflow (DiGi.GIS.WebAPI.UI#105, Views/NodesMap/View.cshtml).
 *
 * Every building of the workflow's county parts is a dot (dot-map.js): a finished one in the colour of the chosen
 * value, a waiting one grey, a failed one hollow. The same values are in a table below. The page knows no result
 * type: the values, their labels, units and scales come with the map answer (GET user/nodes/workflows/map), which
 * is asked every 10 seconds, while the page is visible, for the tiles finished since the last answer. Above the
 * map stands the overview of out-of-date results (GET user/nodes/results/overview), one block per county part.
 *
 * All text is set with textContent: labels, names and references come from data. Requests go through
 * digiUser.fetchWithAuth (user.js, loaded by the layout), which refreshes an expired session once.
 */
(function () {
    'use strict';

    const page = document.getElementById('results-page');
    if (page === null) {
        return;
    }

    const workflowId = page.dataset.workflowId;
    const base = (window.AppBaseUrl || '/').replace(/\/$/, '');

    const pollInterval = 10 * 1000;
    const overviewInterval = 5 * 1000;
    const busyInterval = 60 * 1000;

    // The server's package name of the step that makes building tiles: only a workflow with it has stored results
    // to compare.
    const tilesPackageName = 'server.gis.buildingtiles';

    // The wire numbers of NodeJobStatus and NodeWorkflowStatus (shared), NodeMapCheck and PackageMapScale.
    const statusSucceeded = 10;
    const statusTexts = { 1: 'Queued', 3: 'Running', 6: 'Waiting for approval', 10: 'Finished', 11: 'Failed', 12: 'Canceled', 13: 'Expired' };
    const checkAccepted = 2;
    const checkRejected = 3;
    const scaleDiverging = 2;

    // Buildings as the table and the map know them.
    const stateWaiting = 0;
    const stateFinished = 1;
    const stateFailed = 2;

    // Colour-vision-safe scales: viridis without its darkest end, which vanishes on the dark map, and a
    // blue-white-red scale for differences.
    const sequentialColors = ['#482475', '#414487', '#2a788e', '#22a884', '#7ad151', '#fde725'];
    const divergingColors = ['#2166ac', '#67a9cf', '#d1e5f0', '#f7f7f7', '#fddbc7', '#ef8a62', '#b2182b'];
    const binCount = 64;

    const rowHeight = 30;
    const rowBuffer = 8;

    const element = function (id) { return document.getElementById(id); };

    // ----- the data -----

    let workflow = null;
    let parameters = {};
    let countyIds = [];
    const areas = new Map();

    let buildings = [];
    let indexByKey = new Map();
    let states = new Uint8Array(0);
    let values = new Float64Array(0);
    let jobIds = [];

    let declarations = [];
    let column = null;
    let after = 0;
    let check = 0;
    let ends = null;
    let pendingEnds = null;
    let isDataMissing = false;
    // Changed with the chosen value, so an answer asked for the old one is thrown away.
    let generation = 0;

    let selected = -1;
    let machineNames = null;

    let pollTimer = null;
    let isPolling = false;
    let isFinal = false;

    // ----- helpers -----

    function text(tag, content, className) {
        const node = document.createElement(tag);
        if (className) {
            node.className = className;
        }
        node.textContent = content;
        return node;
    }

    function showStatus(message) {
        const status = element('results-status');
        status.textContent = message || '';
        status.hidden = !message;
    }

    function formatNumber(value) {
        return value.toLocaleString(undefined, { maximumFractionDigits: Math.abs(value) >= 100 ? 0 : 2 });
    }

    function formatTime(value) {
        const time = value ? new Date(value) : null;
        return time === null || isNaN(time.getTime()) ? '' : time.toLocaleString();
    }

    function declaration() {
        return declarations.find(function (item) { return item.Column === column; }) || null;
    }

    function unit() {
        const item = declaration();
        return item && item.Unit ? item.Unit : '';
    }

    function valueLabel() {
        const item = declaration();
        return item ? (item.Label || item.Column || 'Value') : 'Value';
    }

    function firstItem(data) {
        return Array.isArray(data) ? (data[0] || null) : data;
    }

    async function read(url, timeout) {
        const controller = new AbortController();
        const timer = window.setTimeout(function () { controller.abort(); }, timeout || 30 * 1000);
        try {
            const response = await digiUser.fetchWithAuth(url, { method: 'GET', signal: controller.signal });
            if (!response.ok || response.status === 204 || response.status === 202) {
                return { ok: false, status: response.status, data: null };
            }

            return { ok: true, status: response.status, data: await response.json() };
        } catch (error) {
            console.error('Error reading the results map:', error);
            return { ok: false, status: 0, data: null };
        } finally {
            window.clearTimeout(timer);
        }
    }

    async function readRelay(url) {
        const result = await read(url);
        result.data = firstItem(result.data);
        return result;
    }

    function signIn() {
        window.location.assign(`${base}/login?returnUrl=${encodeURIComponent(window.location.pathname + window.location.search)}`);
    }

    function refusalText(status) {
        if (status === 404) {
            return 'This workflow was not found, or the service does not offer the map yet.';
        }

        return status === 503 ? 'The service is unavailable. Trying again.' : 'The service did not answer. Trying again.';
    }

    // ----- the map -----

    const map = digiDotMap.create({
        svg: element('results-map'),
        viewport: element('results-viewport'),
        outlineLayer: element('results-map-outline'),
        pointsLayer: element('results-map-points'),
        markerLayer: element('results-map-marker'),
        label: element('results-map-label'),
        prefix: 'results',
        // The browser checks lower it to compare the two modes on the same buildings.
        canvasThreshold: function () { return typeof window.digiResultsMapCanvasThreshold === 'number' ? window.digiResultsMapCanvasThreshold : 50000; },
        groupKeyOf: groupKeyOf,
        createGroup: createGroup,
        orderGroups: orderGroups,
        labelText: function (index) {
            const building = buildings[index];
            return states[index] === stateFinished ? `${building.reference}: ${formatNumber(values[index])} ${unit()}` : `${building.reference}: ${stateText(index)}`;
        },
        onClick: function (index) { select(index, false); }
    });

    function position(value) {
        if (ends === null || ends.high <= ends.low) {
            return 0.5;
        }

        // A difference keeps its neutral colour at zero while zero is within the ends.
        if (isDiverging() && ends.low < 0 && ends.high > 0) {
            return value < 0 ? Math.max(0, 0.5 * (value - ends.low) / -ends.low) : Math.min(1, 0.5 + 0.5 * value / ends.high);
        }

        return Math.min(1, Math.max(0, (value - ends.low) / (ends.high - ends.low)));
    }

    function isDiverging() {
        const item = declaration();
        return !!item && item.Scale === scaleDiverging;
    }

    function colorAt(t) {
        const colors = isDiverging() ? divergingColors : sequentialColors;
        const scaled = t * (colors.length - 1);
        const low = Math.min(colors.length - 2, Math.floor(scaled));
        const share = scaled - low;
        let result = '#';
        for (let channel = 0; channel < 3; channel++) {
            const from = parseInt(colors[low].substr(1 + 2 * channel, 2), 16);
            const to = parseInt(colors[low + 1].substr(1 + 2 * channel, 2), 16);
            result += Math.round(from + (to - from) * share).toString(16).padStart(2, '0');
        }
        return result;
    }

    function groupKeyOf(index) {
        if (states[index] === stateFailed) {
            return 'failed';
        }

        return states[index] === stateFinished ? Math.round(position(values[index]) * (binCount - 1)) : 'waiting';
    }

    function createGroup(groupKey) {
        const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        if (typeof groupKey === 'number') {
            group.setAttribute('class', 'results-point-group');
            group.setAttribute('fill', colorAt(groupKey / (binCount - 1)));
        } else {
            group.setAttribute('class', `results-point-group results-point-${groupKey}`);
        }
        return group;
    }

    // Waiting first, then the values from low to high, then the failed rings on top, where they can be seen.
    function orderGroups(groupKeys) {
        const order = function (groupKey) { return groupKey === 'waiting' ? -1 : groupKey === 'failed' ? binCount : groupKey; };
        return groupKeys.sort(function (first, second) { return order(first) - order(second); });
    }

    // ----- the legend and its ends -----

    // The 2nd and the 98th percentile of the values, so one outlier does not make everything look the same; null
    // without a value.
    function percentileEnds() {
        let count = 0;
        const sorted = new Float64Array(values.length);
        for (let i = 0; i < values.length; i++) {
            if (states[i] === stateFinished) {
                sorted[count++] = values[i];
            }
        }
        if (count === 0) {
            return null;
        }

        const items = sorted.subarray(0, count).sort();
        const at = function (share) {
            const place = share * (count - 1);
            const low = Math.floor(place);
            return items[low] + (items[Math.min(count - 1, low + 1)] - items[low]) * (place - low);
        };
        return { low: at(0.02), high: at(0.98) };
    }

    function counts() {
        const result = [0, 0, 0];
        for (let i = 0; i < states.length; i++) {
            result[states[i]]++;
        }
        return result;
    }

    function isEnded() {
        return !!workflow && workflow.Status >= statusSucceeded;
    }

    function waitingText() {
        return isEnded() ? 'Not calculated' : 'Waiting';
    }

    function stateText(index) {
        return states[index] === stateFinished ? 'Finished' : states[index] === stateFailed ? 'Failed' : waitingText();
    }

    function renderLegend() {
        const legend = element('results-legend');
        legend.textContent = '';

        const count = counts();
        legend.appendChild(text('h3', unit() ? `${valueLabel()} (${unit()})` : valueLabel(), 'results-card-title'));

        if (ends !== null) {
            const bar = text('div', '', 'results-legend-bar');
            const stops = [];
            for (let i = 0; i <= 10; i++) {
                stops.push(colorAt(i / 10));
            }
            bar.style.background = `linear-gradient(to right, ${stops.join(', ')})`;
            legend.appendChild(bar);

            const middle = isDiverging() && ends.low < 0 && ends.high > 0 ? 0 : (ends.low + ends.high) / 2;
            const labels = text('div', '', 'results-legend-labels');
            labels.append(text('span', formatNumber(ends.low)), text('span', formatNumber(middle)), text('span', formatNumber(ends.high)));
            legend.appendChild(labels);
            const isStale = pendingEnds !== null && (pendingEnds.low !== ends.low || pendingEnds.high !== ends.high);
            legend.appendChild(text('p', isStale ? 'Colour ends: 2nd and 98th percentile of earlier values. “Adjust colours” takes in the new ones.' : 'Colour ends: 2nd and 98th percentile of the values.', 'results-muted'));
        }

        const items = [
            ['results-swatch-finished', `Finished: ${count[stateFinished].toLocaleString()}`],
            ['results-swatch-waiting', `${waitingText()}: ${count[stateWaiting].toLocaleString()}`],
            ['results-swatch-failed', `Failed: ${count[stateFailed].toLocaleString()}`]
        ];
        const list = text('ul', '', 'results-legend-states');
        for (const [className, label] of items) {
            const item = document.createElement('li');
            const swatch = text('span', '', `results-swatch ${className}`);
            swatch.setAttribute('aria-hidden', 'true');
            if (className === 'results-swatch-finished') {
                swatch.style.background = `linear-gradient(135deg, ${colorAt(0)}, ${colorAt(0.5)}, ${colorAt(1)})`;
            }
            item.append(swatch, document.createTextNode(label));
            list.appendChild(item);
        }
        legend.appendChild(list);

        if (isDataMissing) {
            legend.appendChild(text('p', 'Some files of this run are no longer stored, so their buildings show no value.', 'results-muted'));
        }

        element('results-adjust').disabled = pendingEnds === null || ends === null || (pendingEnds.low === ends.low && pendingEnds.high === ends.high);
    }

    element('results-adjust').addEventListener('click', function () {
        ends = pendingEnds;
        redraw();
    });

    element('results-fit').addEventListener('click', function () { map.resetView(); });

    // ----- the table -----

    const table = element('results-table');
    const tableBody = element('results-table-body');
    let order = new Int32Array(0);
    let sortColumn = 'reference';
    let isDescending = false;
    let active = 0;

    function columns() {
        const result = [{ key: 'reference', label: 'Reference' }];
        if (countyIds.length > 1) {
            result.push({ key: 'county', label: 'County part' });
        }
        result.push({ key: 'value', label: unit() ? `${valueLabel()} (${unit()})` : valueLabel() });
        result.push({ key: 'state', label: 'State' });
        return result;
    }

    function cellText(key, index) {
        const building = buildings[index];
        if (key === 'reference') {
            return String(building.reference);
        }
        if (key === 'county') {
            return areaName(building.countyId);
        }
        if (key === 'value') {
            return states[index] === stateFinished ? formatNumber(values[index]) : '';
        }
        return stateText(index);
    }

    // Buildings without a value stand at the end in either direction.
    function compare(first, second) {
        const sign = isDescending ? -1 : 1;
        if (sortColumn === 'value') {
            const isFirst = states[first] === stateFinished;
            const isSecond = states[second] === stateFinished;
            if (isFirst !== isSecond) {
                return isFirst ? -1 : 1;
            }
            if (isFirst && values[first] !== values[second]) {
                return sign * (values[first] - values[second]);
            }
        } else if (sortColumn === 'state' && states[first] !== states[second]) {
            return sign * (states[first] - states[second]);
        } else if (sortColumn === 'county' && buildings[first].countyId !== buildings[second].countyId) {
            return sign * (buildings[first].countyId - buildings[second].countyId);
        }

        const reference_First = String(buildings[first].reference);
        const reference_Second = String(buildings[second].reference);
        const result = reference_First < reference_Second ? -1 : reference_First > reference_Second ? 1 : 0;
        return sortColumn === 'reference' ? sign * result : result;
    }

    function sortTable() {
        const current = order.length > active ? order[active] : -1;
        const items = new Array(buildings.length);
        for (let i = 0; i < items.length; i++) {
            items[i] = i;
        }
        items.sort(compare);
        order = Int32Array.from(items);
        // The keyboard stays on the building it was on, wherever it moved to.
        const place = current === -1 ? -1 : order.indexOf(current);
        active = place === -1 ? 0 : place;
    }

    function renderTableHead() {
        const head = element('results-table-head');
        const items = columns();
        const focused = document.activeElement && head.contains(document.activeElement) ? document.activeElement.dataset.column : null;
        head.textContent = '';
        head.style.gridTemplateColumns = items.length === 4 ? '2fr 1.5fr 1fr 1fr' : '2fr 1fr 1fr';
        for (const item of items) {
            const cell = text('div', '', 'results-cell');
            cell.setAttribute('role', 'columnheader');
            cell.setAttribute('aria-sort', item.key !== sortColumn ? 'none' : isDescending ? 'descending' : 'ascending');

            const button = text('button', item.key === sortColumn ? `${item.label} ${isDescending ? '▼' : '▲'}` : item.label, 'results-sort');
            button.type = 'button';
            button.dataset.column = item.key;
            // A long label is cut to the column's width; the whole of it is read from here.
            button.title = item.label;
            button.addEventListener('click', function () {
                isDescending = sortColumn === item.key ? !isDescending : false;
                sortColumn = item.key;
                sortTable();
                renderTable();
            });
            cell.appendChild(button);
            head.appendChild(cell);
            if (focused === item.key) {
                button.focus();
            }
        }
    }

    function renderTable() {
        renderTableHead();
        element('results-table-count').textContent = buildings.length.toLocaleString();
        table.setAttribute('aria-rowcount', buildings.length + 1);
        element('results-table-spacer').style.height = `${buildings.length * rowHeight}px`;
        renderRows();
    }

    function renderRows() {
        const slice = element('results-table-slice');
        const first = Math.max(0, Math.floor(tableBody.scrollTop / rowHeight) - rowBuffer);
        const last = Math.min(order.length, Math.ceil((tableBody.scrollTop + tableBody.clientHeight) / rowHeight) + rowBuffer);
        const items = columns();

        slice.textContent = '';
        slice.style.transform = `translateY(${first * rowHeight}px)`;
        for (let place = first; place < last; place++) {
            const index = order[place];
            const row = text('div', '', 'results-row');
            row.id = `results-row-${place}`;
            row.setAttribute('role', 'row');
            row.setAttribute('aria-rowindex', place + 2);
            row.setAttribute('aria-selected', index === selected ? 'true' : 'false');
            row.classList.toggle('results-row-active', place === active);
            row.style.gridTemplateColumns = items.length === 4 ? '2fr 1.5fr 1fr 1fr' : '2fr 1fr 1fr';
            for (const item of items) {
                const cell = text('div', cellText(item.key, index), 'results-cell');
                cell.setAttribute('role', 'gridcell');
                row.appendChild(cell);
            }
            row.addEventListener('click', function () {
                active = place;
                select(index, true);
            });
            slice.appendChild(row);
        }

        if (active >= first && active < last) {
            table.setAttribute('aria-activedescendant', `results-row-${active}`);
        } else {
            table.removeAttribute('aria-activedescendant');
        }
    }

    function moveActive(place) {
        if (order.length === 0) {
            return;
        }

        active = Math.min(order.length - 1, Math.max(0, place));
        const top = active * rowHeight;
        if (top < tableBody.scrollTop) {
            tableBody.scrollTop = top;
        } else if (top + rowHeight > tableBody.scrollTop + tableBody.clientHeight) {
            tableBody.scrollTop = top + rowHeight - tableBody.clientHeight;
        }
        renderRows();
    }

    tableBody.addEventListener('scroll', function () { renderRows(); });

    table.addEventListener('keydown', function (event) {
        // The sort buttons of the head keep their own keys.
        if (event.target !== table) {
            return;
        }

        const pageRows = Math.max(1, Math.floor(tableBody.clientHeight / rowHeight) - 1);
        const moves = { ArrowDown: active + 1, ArrowUp: active - 1, PageDown: active + pageRows, PageUp: active - pageRows, Home: 0, End: order.length - 1 };
        if (Object.prototype.hasOwnProperty.call(moves, event.key)) {
            event.preventDefault();
            moveActive(moves[event.key]);
        } else if ((event.key === 'Enter' || event.key === ' ') && order.length > active) {
            event.preventDefault();
            select(order[active], true);
        }
    });

    // ----- the selected building -----

    function areaName(countyId) {
        const area = areas.get(countyId);
        return area ? [area.code, area.name].filter(Boolean).join(' ') : String(countyId);
    }

    async function readMachineNames() {
        if (machineNames === null) {
            const result = await readRelay(`${base}/user/nodes`);
            if (result.ok && result.data) {
                machineNames = new Map((result.data.NodeOverviews || []).map(function (item) {
                    const machine = item.Node || {};
                    return [machine.Id, (machine.DisplayName || '').trim() || (machine.MachineName || '').trim() || 'Machine'];
                }));
            }
        }

        return machineNames;
    }

    function select(index, isFromTable) {
        selected = index;
        const building = buildings[index];
        map.setRings([{ x: building.x, y: building.y, className: 'results-point-marker' }]);
        // Picked in the table: the map follows. Picked on the map: the table follows.
        if (isFromTable) {
            map.panTo(building.x, building.y);
            renderRows();
        } else {
            moveActive(order.indexOf(index));
        }
        renderBuilding();
    }

    let buildingRequest = 0;
    // What the panel shows, so a poll asks for the job again only when the building has changed.
    let buildingShown = '';

    async function renderBuilding() {
        if (selected === -1) {
            return;
        }

        const request = ++buildingRequest;
        const index = selected;
        const building = buildings[index];
        const jobId = jobIds[index];
        const shown = [index, states[index], values[index], jobId, column, workflow.Status].join('|');
        if (shown === buildingShown) {
            return;
        }
        buildingShown = shown;

        const list = element('results-building-list');

        const rows = [
            ['Reference', String(building.reference)],
            ['County part', areaName(building.countyId)],
            ['State', stateText(index)]
        ];
        if (states[index] === stateFinished) {
            rows.push([valueLabel(), `${formatNumber(values[index])} ${unit()}`.trim()]);
        }
        rows.push(['Run', `${workflow.Name} ${workflow.Version}, started ${formatTime(workflow.CreatedAt)}`]);

        const show = function (items) {
            list.textContent = '';
            for (const [name, value] of items) {
                list.append(text('dt', name), text('dd', value));
            }
        };

        show(rows);
        list.hidden = false;
        element('results-building-empty').hidden = true;
        element('results-building-details').href = `${base}/building2D/detailsbyreference?reference=${encodeURIComponent(building.reference)}&countyid=${building.countyId}`;
        element('results-building-links').hidden = false;

        if (!jobId) {
            return;
        }

        const [result, names] = await Promise.all([readRelay(`${base}/user/nodes/jobs/item?id=${encodeURIComponent(jobId)}`), readMachineNames()]);
        if (request !== buildingRequest) {
            return;
        }

        const job = result.ok && result.data ? result.data.NodeJob || {} : null;
        if (job === null) {
            rows.push(['Machine', 'Not known']);
        } else {
            const nodeId = job.ClaimedNodeId || job.NodeId;
            rows.push(['Machine', (names && names.get(nodeId)) || (nodeId ? 'A machine that was removed' : 'Not known')]);
            if (states[index] === stateFailed && statusTexts[job.Status]) {
                rows.push(['Job', statusTexts[job.Status]]);
            }
            rows.push([states[index] === stateFinished ? 'Calculated' : 'Ended', formatTime(job.FinishedAt) || 'Not known']);
        }
        show(rows);
    }

    // ----- the run -----

    function renderRun() {
        const item = declarations.length > 0 ? valueLabel() : (workflow.Name || 'Workflow');
        element('results-title').textContent = `${item}: results map`;
        element('results-run').textContent = [
            `${workflow.Name} ${workflow.Version}`,
            workflow.IsTrial ? 'Trial' : '',
            `started ${formatTime(workflow.CreatedAt)}`,
            statusTexts[workflow.Status] || ''
        ].filter(Boolean).join(' · ');

        const line = element('results-check');
        line.hidden = check === 0;
        line.textContent = check === checkRejected ? 'Rejected by the check' : check === checkAccepted ? 'Checked' : isEnded() ? 'Not checked' : 'Not checked yet';
        line.classList.toggle('results-check-rejected', check === checkRejected);
    }

    function redraw() {
        renderRun();
        renderLegend();
        map.regroup();
        sortTable();
        renderTable();
        renderBuilding();
    }

    // ----- the values -----

    function applyTiles(tiles) {
        for (const tile of tiles) {
            if (!Array.isArray(tile.Rows)) {
                isDataMissing = true;
                continue;
            }

            for (const row of tile.Rows) {
                const index = indexByKey.get(`${row.Reference}|${row.CountyId}`);
                if (index === undefined) {
                    continue;
                }

                if (tile.Status === statusSucceeded && typeof row.Value === 'number') {
                    states[index] = stateFinished;
                    values[index] = row.Value;
                    jobIds[index] = tile.JobId;
                } else if (states[index] !== stateFinished) {
                    states[index] = stateFailed;
                    jobIds[index] = tile.JobId;
                }
            }
        }
    }

    function renderValueChoices() {
        const list = element('results-value');
        if (list.options.length === declarations.length) {
            list.value = column;
            return;
        }

        list.textContent = '';
        for (const item of declarations) {
            const option = text('option', item.Label || item.Column);
            option.value = item.Column;
            list.appendChild(option);
        }
        list.value = column;
        list.parentElement.hidden = declarations.length < 2;
    }

    element('results-value').addEventListener('change', function () {
        column = element('results-value').value;
        generation++;
        after = 0;
        ends = null;
        pendingEnds = null;
        isDataMissing = false;
        isFinal = false;
        states.fill(stateWaiting);
        values.fill(0);
        jobIds = new Array(buildings.length);
        redraw();
        poll();
    });

    async function readWorkflow() {
        const result = await readRelay(`${base}/user/nodes/workflows/item?id=${encodeURIComponent(workflowId)}`);
        if (result.ok && result.data && result.data.NodeWorkflow) {
            workflow = result.data.NodeWorkflow;
        }

        return result;
    }

    function schedule(delay) {
        window.clearTimeout(pollTimer);
        pollTimer = null;
        if (!isFinal && document.visibilityState === 'visible') {
            pollTimer = window.setTimeout(poll, delay);
        }
    }

    // One round: the state of the workflow, then every tile finished since the last answer. The state is read
    // first, so a round that found the workflow ended has read everything it left.
    async function poll() {
        if (isPolling) {
            return;
        }

        isPolling = true;
        window.clearTimeout(pollTimer);
        const generation_Round = generation;

        const state = await readWorkflow();
        if (state.status === 401) {
            signIn();
            return;
        }

        let isDrained = false;
        let hasNew = false;
        let failure = state.ok ? 0 : state.status || -1;
        while (failure === 0 && generation_Round === generation) {
            const query = [`id=${encodeURIComponent(workflowId)}`, `after=${after}`];
            if (column !== null) {
                query.push(`value=${encodeURIComponent(column)}`);
            }

            const result = await readRelay(`${base}/user/nodes/workflows/map?${query.join('&')}`);
            if (generation_Round !== generation) {
                break;
            }

            if (result.status === 401) {
                signIn();
                return;
            }

            if (!result.ok || !result.data) {
                failure = result.status || -1;
                break;
            }

            const data = result.data;
            const after_Previous = after;
            declarations = data.Values || [];
            column = data.Value || column;
            check = data.Check || 0;
            after = data.After || after;
            const tiles = data.Tiles || [];
            hasNew = hasNew || tiles.length > 0;
            applyTiles(tiles);

            // An answer that moves nowhere ends the round too, so it is never asked in a tight loop.
            if (!data.HasMore || after === after_Previous) {
                isDrained = !data.HasMore;
                break;
            }
        }

        isPolling = false;
        if (generation_Round !== generation) {
            poll();
            return;
        }

        if (failure === 0) {
            showStatus(declarations.length === 0 ? 'This workflow has no values to draw.' : '');
            isFinal = isDrained && isEnded();
        } else {
            showStatus(refusalText(failure));
            // A workflow that does not exist will not appear by asking again.
            isFinal = failure === 404;
        }

        if (hasNew || isDrained) {
            // The first values set the ends; later ones move them only on "Adjust colours".
            pendingEnds = percentileEnds();
            ends = ends || pendingEnds;
            renderValueChoices();
            redraw();
        }

        schedule(failure === 0 ? pollInterval : busyInterval);
    }

    // Set once the buildings are on the map, from when there is something to ask values for.
    let isReady = false;

    document.addEventListener('visibilitychange', function () {
        if (document.visibilityState === 'visible') {
            if (isReady && !isFinal) {
                poll();
            }
        } else {
            window.clearTimeout(pollTimer);
        }
    });

    // ----- the overview of out-of-date results (25 §4.3) -----

    // The run's parameters without its county parts: the overview is asked for one of them at a time.
    function overviewParameters() {
        const result = Object.assign({}, parameters);
        delete result.countyIds;
        return result;
    }

    function updateAddress(countyId, includeUnknownAge) {
        const run = Object.assign({}, parameters, { countyIds: [countyId], selection: 2, includeUnknownAge: includeUnknownAge });
        const query = [
            `workflow=${encodeURIComponent(workflow.Name)}`,
            `version=${encodeURIComponent(workflow.Version)}`,
            `parameters=${encodeURIComponent(JSON.stringify(run))}`
        ];
        if (workflow.Target === 1 && workflow.NodeId) {
            query.push(`nodeId=${encodeURIComponent(workflow.NodeId)}`);
        }

        return `${base}/settings/nodes?${query.join('&')}`;
    }

    function createOverview(countyId) {
        const card = text('div', '', 'gis-card results-overview-card');
        const title = text('h3', '', 'results-card-title');
        const message = text('p', 'Comparing the stored results…', 'results-muted');
        message.setAttribute('role', 'status');
        const body = text('div', '', 'results-overview-body');
        body.hidden = true;
        card.append(title, message, body);
        element('results-overview').appendChild(card);

        let timer = null;
        let includeUnknownAge = false;

        function renderTitle() {
            const radii = Array.isArray(parameters.radii) ? `radii ${parameters.radii.join(', ')} m` : '';
            title.textContent = [declarations.length > 0 ? valueLabel() : workflow.Name, areaName(countyId), radii].filter(Boolean).join(' · ');
        }

        function renderCounts(overview) {
            body.textContent = '';
            const list = text('dl', '', 'results-list results-counts');
            const add = function (name, count, note) {
                const value = text('dd', (count || 0).toLocaleString());
                if (note) {
                    value.appendChild(note);
                }
                list.append(text('dt', name), value);
            };

            add('Up to date', overview.UpToDateCount);
            add('Changed', overview.ChangedCount, text('span', 'building or surroundings changed', 'results-muted'));
            add('Missing', overview.MissingCount, text('span', 'never calculated', 'results-muted'));

            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = includeUnknownAge;
            const label = text('label', '', 'results-unknown');
            label.append(checkbox, document.createTextNode(' calculate these too'));
            add('Unknown age', overview.UnknownAgeCount, label);
            body.appendChild(list);

            body.appendChild(text('p', `As of ${formatTime(overview.ComputedAt)}.`, 'results-muted'));
            if (overview.IsSharedDataWriter === false) {
                body.appendChild(text('p', 'Your account does not write shared results: what you calculate stays private.', 'results-muted'));
            }

            const actions = text('div', '', 'results-actions');
            const show = text('button', 'Show on map', 'gis-button gis-button-secondary');
            show.type = 'button';
            show.addEventListener('click', function () { element('results-work').scrollIntoView({ behavior: 'smooth', block: 'start' }); });
            const update = text('a', '', 'gis-button');
            const renderUpdate = function () {
                const count = (overview.ChangedCount || 0) + (overview.MissingCount || 0) + (includeUnknownAge ? overview.UnknownAgeCount || 0 : 0);
                update.textContent = `Update ${count.toLocaleString()}`;
                if (count > 0) {
                    update.href = updateAddress(countyId, includeUnknownAge);
                    update.removeAttribute('aria-disabled');
                } else {
                    update.removeAttribute('href');
                    update.setAttribute('aria-disabled', 'true');
                }
            };
            checkbox.addEventListener('change', function () {
                includeUnknownAge = checkbox.checked;
                renderUpdate();
            });
            renderUpdate();
            actions.append(show, update);
            body.appendChild(actions);
        }

        async function load() {
            window.clearTimeout(timer);
            if (document.visibilityState !== 'visible') {
                timer = window.setTimeout(load, overviewInterval);
                return;
            }

            const query = [
                `workflow=${encodeURIComponent(workflow.Name)}`,
                `countyId=${countyId}`,
                `parameters=${encodeURIComponent(JSON.stringify(overviewParameters()))}`,
                `version=${encodeURIComponent(workflow.Version)}`
            ];
            const result = await readRelay(`${base}/user/nodes/results/overview?${query.join('&')}`);
            renderTitle();

            if (result.ok && result.data) {
                message.hidden = true;
                body.hidden = false;
                renderCounts(result.data);
                return;
            }

            // 404: this workflow has nothing to compare, or the service does not offer the overview yet.
            if (result.status === 404) {
                card.remove();
                return;
            }

            if (result.status === 202) {
                message.textContent = 'Comparing the stored results…';
                timer = window.setTimeout(load, overviewInterval);
                return;
            }

            message.textContent = result.status === 429
                ? 'Too many comparisons of your account wait already. Trying again later.'
                : 'The stored results could not be compared. Trying again later.';
            timer = window.setTimeout(load, busyInterval);
        }

        renderTitle();
        load();
    }

    // ----- loading -----

    function readParameters(json) {
        try {
            const result = JSON.parse(json || '{}');
            return result && typeof result === 'object' && !Array.isArray(result) ? result : {};
        } catch (error) {
            return {};
        }
    }

    async function readCounty(countyId) {
        const [outline, centroids, area] = await Promise.all([
            read(`${base}/administrativeareal2D/svg/polygonsbyid?id=${countyId}`, 60 * 1000),
            read(`${base}/building2D/point2dsbyadministrativeareal2Did?administrativeareal2Did=${countyId}`, 120 * 1000),
            read(`${base}/nodes/map/area?id=${countyId}`)
        ]);

        if (area.ok && area.data) {
            areas.set(countyId, area.data);
        }

        return {
            outlines: outline.ok && Array.isArray(outline.data) ? outline.data : null,
            // A reference is unique only within a county part, and only the run's own parts are drawn.
            centroids: centroids.ok && Array.isArray(centroids.data) ? centroids.data.filter(function (item) { return item.countyId === countyId; }) : null
        };
    }

    async function load() {
        const result = await readWorkflow();
        if (result.status === 401) {
            signIn();
            return;
        }

        if (!result.ok || !workflow) {
            showStatus(refusalText(result.status));
            if (result.status !== 404) {
                window.setTimeout(load, busyInterval);
            }
            return;
        }

        parameters = readParameters(result.data.ParametersJson);
        countyIds = Array.from(new Set((Array.isArray(parameters.countyIds) ? parameters.countyIds : []).filter(function (item) { return Number.isInteger(item) && item > 0; })));
        renderRun();
        if (countyIds.length === 0) {
            showStatus('This workflow names no county part, so there are no buildings to draw.');
            return;
        }

        showStatus('Reading the buildings…');
        const counties = await Promise.all(countyIds.map(readCounty));
        if (counties.some(function (county) { return county.outlines === null || county.centroids === null; })) {
            showStatus('The buildings of the area are unavailable. Trying again.');
            window.setTimeout(load, busyInterval);
            return;
        }

        buildings = [].concat.apply([], counties.map(function (county) { return county.centroids; }));
        indexByKey = new Map(buildings.map(function (building, index) { return [`${building.reference}|${building.countyId}`, index]; }));
        states = new Uint8Array(buildings.length);
        values = new Float64Array(buildings.length);
        jobIds = new Array(buildings.length);

        element('results-work').hidden = false;
        element('results-table-section').hidden = false;
        if (!map.setOutline([].concat.apply([], counties.map(function (county) { return county.outlines; })))) {
            showStatus('The area outline is unavailable.');
            return;
        }
        map.setPoints(buildings);
        sortTable();
        renderTable();

        isReady = true;
        await poll();

        if ((result.data.Steps || []).some(function (step) { return step.PackageName === tilesPackageName; })) {
            element('results-overview').hidden = false;
            countyIds.forEach(createOverview);
        }
    }

    load();
})();
