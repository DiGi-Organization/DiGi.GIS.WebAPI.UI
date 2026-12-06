// DiGi.GIS.WebAPI.UI — host integration for the generic DiGi.GLTF.WebAPI viewer engine.
// The core engine (gltf-viewer-core.js) renders the scene and handles navigation and
// selection; the shared panels (gltf-viewer-panels.js, DiGi.GLTF.WebAPI) fetch the payload and
// fill the lighting sliders, the Properties JSON inspector, the scene table, the side panel
// toggles and resizers and the card folding. This script owns what is GIS-specific around them:
// the date/time sun clock (the gis solar/sundirection route), the Scene panel "Change" button
// and its modal (communication scene).

import { GltfViewer, GltfStatusTerminal, readSceneData, readGlbBytes, reportStatus, updateLastStatus, formatElapsed } from 'gltf-viewer-core';
import { fetchGlb, fillProperties, fillSceneInfo, initCardFolding, initLightingPanel, initSidePanels } from 'gltf-viewer-panels';

const SCENE_NOTE = 'Geometry is rendered around a local origin; the reference point stores the original world offset.';

// Scene panel: the reference point and the object count (shared table and note), plus the "Change"
// button between them on pages that carry the scene-change modal (communication scene).
function fillScenePanel(referencePoint, objectCount) {
    const rows = referencePoint
        ? [['Reference point X', referencePoint.X], ['Reference point Y', referencePoint.Y], ['Reference point Z', referencePoint.Z]]
        : [];
    rows.push(['Objects', objectCount]);

    const table = fillSceneInfo('gltf-scene-info', rows, SCENE_NOTE);

    const changeModal = document.getElementById('scene-change-modal');
    if (table && changeModal) {
        const changeButton = document.createElement('button');
        changeButton.type = 'button';
        changeButton.className = 'gis-button';
        changeButton.textContent = 'Change';
        changeButton.title = 'Change the analyzed circular area';
        changeButton.addEventListener('click', () => {
            const container = document.getElementById('gltf-viewer-container');
            if (!container) {
                return;
            }
            document.getElementById('scene-change-x').value = container.dataset.centerX || '';
            document.getElementById('scene-change-y').value = container.dataset.centerY || '';
            document.getElementById('scene-change-radius').value = container.dataset.radius || '';
            changeModal.style.display = 'flex';
        });
        table.after(changeButton);
    }
}

// Date/time driven sun position. The date picker and the hour slider send the scene's world
// location (the glTF reference point) and the selected moment to the sun-direction endpoint;
// the solar math and the GIS coordinate conversion live server side (DiGi.Solar / DiGi.GIS).
// The returned azimuth/altitude animate the two lighting sliders, which drive the scene light
// through the existing initLightingPanel wiring (synthetic 'input' events), so this function
// never touches the viewer directly.
const SUN_CLOCK_DEBOUNCE_MS = 150;   // one request per drag pause instead of one per tick
const SUN_CLOCK_TWEEN_MS = 500;      // smooth slider/light sweep to the fetched angles

function initSunClock(viewer, referencePoint) {
    const dateInput = document.getElementById('gltf-sun-date');
    const hourInput = document.getElementById('gltf-sun-hour');
    const hourValue = document.getElementById('gltf-sun-hour-value');
    const azimuthInput = document.getElementById('gltf-sun-azimuth');
    const altitudeInput = document.getElementById('gltf-sun-altitude');
    const container = document.getElementById('gltf-viewer-container');
    if (!dateInput || !hourInput || !azimuthInput || !altitudeInput || !container) {
        return;
    }

    const sunDirectionUrl = container.dataset.sunDirectionUrl;

    // World location of the scene: the glTF reference point holds the original world offset;
    // scene-parameter pages (communication views) carry the analyzed center as a data attribute.
    const x = referencePoint?.X ?? parseFloat(container.dataset.centerX);
    const y = referencePoint?.Y ?? parseFloat(container.dataset.centerY);
    if (!sunDirectionUrl || !isFinite(x) || !isFinite(y)) {
        dateInput.disabled = true;
        hourInput.disabled = true;
        dateInput.title = 'The scene carries no world location - the sun position cannot be computed.';
        return;
    }

    // Defaults: today, now (quarter-hour resolution). Built from local time parts - toISOString
    // would shift the date across the UTC boundary.
    const now = new Date();
    const pad = (value) => String(value).padStart(2, '0');
    dateInput.value = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
    hourInput.value = Math.round((now.getHours() + now.getMinutes() / 60) * 4) / 4;

    const formatHour = (value) => {
        const hours = Math.floor(value);
        const minutes = Math.round((value - hours) * 60);
        return `${pad(hours === 24 ? 24 : hours)}:${pad(minutes)}`;
    };

    let debounceTimer = null;
    let abortController = null;
    let tweenTimer = null;
    let applyingTween = false;

    // A manual grab of the azimuth/altitude sliders takes priority over a running sweep. The
    // sweep itself re-dispatches 'input' on the same sliders, so those synthetic events are
    // flagged and ignored here.
    for (const input of [azimuthInput, altitudeInput]) {
        input.addEventListener('input', () => {
            if (!applyingTween && tweenTimer !== null) {
                clearInterval(tweenTimer);
                tweenTimer = null;
            }
        });
    }

    // Sweeps both sliders (and through their 'input' wiring the scene light) to the target
    // angles: azimuth along the shortest arc across the 0/360 wrap, altitude clamped to the
    // slider range (the backend reports negative altitudes at night; the light stays at the
    // slider minimum then). Timer driven so the sweep is independent of the render loop.
    const animateSunTo = (azimuth, altitude) => {
        if (tweenTimer !== null) {
            clearInterval(tweenTimer);
        }

        const startAzimuth = parseFloat(azimuthInput.value);
        const startAltitude = parseFloat(altitudeInput.value);
        const azimuthDelta = ((azimuth - startAzimuth + 540) % 360) - 180;
        const targetAltitude = Math.min(Math.max(altitude, parseFloat(altitudeInput.min)), parseFloat(altitudeInput.max));
        const start = performance.now();

        tweenTimer = setInterval(() => {
            const t = Math.min(1, (performance.now() - start) / SUN_CLOCK_TWEEN_MS);
            const eased = t * t * (3 - 2 * t); // smoothstep ease-in-out

            applyingTween = true;
            azimuthInput.value = ((startAzimuth + azimuthDelta * eased) % 360 + 360) % 360;
            altitudeInput.value = startAltitude + (targetAltitude - startAltitude) * eased;
            azimuthInput.dispatchEvent(new Event('input'));
            applyingTween = false;

            if (t >= 1) {
                clearInterval(tweenTimer);
                tweenTimer = null;
            }
        }, 16);
    };

    const requestSunDirection = () => {
        if (hourValue) {
            hourValue.textContent = formatHour(parseFloat(hourInput.value));
        }
        if (!dateInput.value) {
            return; // cleared date picker
        }

        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(async () => {
            abortController?.abort();
            abortController = new AbortController();
            try {
                const url = `${sunDirectionUrl}?x=${encodeURIComponent(x)}&y=${encodeURIComponent(y)}` +
                    `&date=${encodeURIComponent(dateInput.value)}&hour=${encodeURIComponent(hourInput.value)}`;
                const response = await fetch(url, { signal: abortController.signal });
                if (!response.ok) {
                    return;
                }

                const data = await response.json();
                const azimuth = data.azimuth ?? data.Azimuth;
                const altitude = data.altitude ?? data.Altitude;
                if (!isFinite(azimuth) || !isFinite(altitude)) {
                    return;
                }

                // The endpoint returns the true solar azimuth (0 = north, clockwise). The viewer
                // places the sun with azimuth 0 at three.js +Z, which is geographic south in the
                // Z-up -> Y-up rotated scene, so the compass angle maps to 180 - azimuth.
                animateSunTo((((180 - azimuth) % 360) + 360) % 360, altitude);
            } catch {
                // Aborted by a newer request or the endpoint is unreachable - keep the current sun.
            }
        }, SUN_CLOCK_DEBOUNCE_MS);
    };

    dateInput.addEventListener('change', requestSunDirection);
    hourInput.addEventListener('input', requestSunDirection);

    if (hourValue) {
        hourValue.textContent = formatHour(parseFloat(hourInput.value));
    }
}

// Side panels: the right and left fold toggles and drag resizers (widths clamped to 200-600 px and
// 150-500 px, kept in localStorage) and the per-card folding (every card starts folded unless
// data-expanded="true"). Wired independently of the viewer so they work before the glTF payload
// finishes loading; the engine's ResizeObserver refits the 3D canvas.
initSidePanels();
initCardFolding();

const container = document.getElementById('gltf-viewer-container');
if (container) {
    (async () => {
        const loader = document.getElementById('gltf-loader');

        // Status terminal: attached before the payload fetch so the loading task is its first
        // entry; the viewer engine reuses this instance instead of creating a second one.
        GltfStatusTerminal.attach(container);
        reportStatus('Loading...');

        const loadingStart = performance.now();
        const loadingTimer = setInterval(() => updateLastStatus(`Loading... (${formatElapsed(loadingStart)})`), 200);
        const stopLoadingTimer = () => { clearInterval(loadingTimer); };

        const hideLoader = () => {
            if (loader) {
                loader.style.display = 'none';
            }
        };

        const propertiesPanel = document.getElementById('gltf-properties');

        // Replaces the Properties panel with a message.
        const showMessage = (message) => {
            if (propertiesPanel) {
                const span = document.createElement('span');
                span.className = 'gltf-muted';
                span.textContent = message;
                propertiesPanel.replaceChildren(span);
            }
        };

        try {
            const sceneData = readSceneData('gltf-scene-data');

            const showScene = (glbBuffer) => {
                const viewer = new GltfViewer(container, sceneData, glbBuffer);

                // Exposed on window for debugging and UI automation.
                window.gltfViewer = viewer;

                container.addEventListener('gltf-ready', (event) => {
                    hideLoader();
                    stopLoadingTimer();
                    reportStatus(`Loaded in ${formatElapsed(loadingStart)}`);

                    initLightingPanel(viewer);
                    initSunClock(viewer, event.detail.referencePoint);
                    fillScenePanel(event.detail.referencePoint, event.detail.objectCount);

                    // The page shell does not know the object count upfront in streamed mode.
                    const title = document.getElementById('gltf-title');
                    if (title && event.detail.objectCount > 0) {
                        title.textContent = `${title.textContent} — ${event.detail.objectCount} objects`;
                    }
                });

                container.addEventListener('gltf-error', (event) => {
                    hideLoader();
                    stopLoadingTimer();
                    const panel = document.getElementById('gltf-properties');
                    if (panel) {
                        panel.innerHTML = '<span class="gltf-muted" style="color: var(--danger-color);">Error loading 3D scene data. The requested area may be too large to fit in browser memory.</span>';
                    }
                    reportStatus(`Error: ${event.detail?.error?.message || 'Failed to load 3D scene data.'}`);
                });

                container.addEventListener('gltf-selectionchanged', (event) => {
                    fillProperties(viewer, event.detail.references, 'gltf-properties');

                    const references = (event.detail.references ?? []).filter((reference) => reference);
                    reportStatus(references.length === 0
                        ? 'Selection cleared'
                        : `Selected (${references.length}): ${references.join(', ')}`);
                });
            };

            // Streamed delivery is preferred: the binary glTF payload is fetched from the glb endpoint
            // (raw binary, browser-cacheable). The embedded base64 payload is the fallback mode; its
            // decode is asynchronous so multi-megabyte scenes never block the UI thread.
            const glbUrl = container.dataset.glbUrl;
            const fetched = glbUrl ? await fetchGlb(glbUrl) : { buffer: await readGlbBytes('gltf-glb-base64'), message: null, status: 0 };

            if (fetched.buffer) {
                showScene(fetched.buffer);
                return;
            }

            hideLoader();
            stopLoadingTimer();
            const message = fetched.message || 'No objects were found for this request.';
            reportStatus(message);
            showMessage(message);
        } catch {
            hideLoader();
            stopLoadingTimer();
            const panel = document.getElementById('gltf-properties');
            if (panel) {
                panel.innerHTML = '<span class="gltf-muted">Failed to load the 3D scene.</span>';
            }
            reportStatus('Failed to load the 3D scene.');
        }
    })();
}

(function () {
    const modal = document.getElementById('scene-change-modal');
    if (!modal) {
        return;
    }

    const okButton = document.getElementById('scene-change-ok-button');
    const cancelButton = document.getElementById('scene-change-cancel-button');

    if (cancelButton) {
        cancelButton.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }

    if (okButton) {
        okButton.addEventListener('click', () => {
            const x = document.getElementById('scene-change-x')?.value;
            const y = document.getElementById('scene-change-y')?.value;
            const radiusStr = document.getElementById('scene-change-radius')?.value;

            if (!x || !y || !radiusStr) {
                return;
            }

            const radius = parseFloat(radiusStr);
            if (isNaN(radius) || radius <= 0) {
                return;
            }

            if (radius > 1500) {
                alert(`The requested search radius (${radius.toLocaleString()} m) exceeds the maximum allowed display limit of 1,500 m. Please reduce the radius to proceed.`);
                return;
            }

            if (radius > 1000) {
                const proceed = confirm(`The requested search radius (${radius.toLocaleString()} m) is greater than 1,000 m. Retrieving and rendering 3D data for a large area may take longer. Do you want to proceed?`);
                if (!proceed) {
                    return;
                }
            }

            window.location.href = `/communication/buildingsbyradius?centerX=${encodeURIComponent(x)}&centerY=${encodeURIComponent(y)}&radius=${encodeURIComponent(radius)}`;
        });
    }
})();