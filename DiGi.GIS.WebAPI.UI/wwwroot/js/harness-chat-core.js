/*
 * DiGi.Harness chat widget (framework-free).
 *
 * Edited only in DiGi.Harness.WebAPI; hosts copy it into their wwwroot with a build target (as gltf-viewer-core.js),
 * and style it with their own design system through the harness-chat-* class names.
 *
 * Talks to HarnessChatController (harness/harnesschat):
 *   GET  configuration                 -> { Enabled, DefaultProviderName, Providers[], ThinkingVisibilities[] }
 *        a provider: { Name, DisplayName, Model, Service?, ChatOnly?, NodeId?, Unusable? }; "own:<id>" is the user's own
 *   POST sessions { Provider }         -> { Id, ProviderName, DisplayName }
 *   GET  sessions/{id}?thinkingvisibility=  -> the transcript (a DiGi Conversation)
 *   DELETE sessions/{id}
 *   GET  sessions/{id}/export?mode=Messages|Full -> a DiGi ConversationExport, as a file download (Content-Disposition)
 *   POST sessions/{id}/messages { Text, ThinkingVisibility, ClientTools? } -> text/event-stream, one JSON event per data line
 *   POST sessions/{id}/toolresults { ToolUseId, Content, IsError } -> 204 (the answer to a ClientToolCallEvent)
 *
 * Client tools: create(container, { clientTools: { definitions, run } }) declares tools that run in the page.
 * The names of definitions (tool names, or { name, ... } objects such as listTools() returns) go with every message;
 * the model gets the host's own definitions, and only when the host implements IHarnessClientToolHost. The server
 * sends the client calls of a step one at a time in the model's order; the widget still runs them one at a time, in
 * arrival order. On each ClientToolCallEvent it calls run(name, input) and posts what it returns (a string as is,
 * anything else as JSON) or, when it throws, the error message with IsError. The adapter must throw on a refusal:
 * returning { ok: false } would be posted as a success. The tool row shows the call running in the page, then ok or
 * failed as for server tools; a call that ran after Stop (its answer gets 404) is marked "applied after stop".
 *
 * Models: a new chat takes the account's default; a chat keeps its model until it ends, and choosing another one starts
 * a new chat. When a model fails the panel says why and offers the picker; it never goes on with another model by itself.
 * options.resolveProviders(providers) lets a host complete the list (a removed machine); the list is shown without
 * waiting for it and changed when it answers.
 * A model chosen before the first message is kept in sessionStorage until its chat starts, also on the next page. When
 * a stored chat cannot be read, no model is named and nothing is sent until it can.
 *
 * Layout: the header holds the title and the actions (New chat, Export); the message box holds the text and, under it, a
 * bar with Thinking, Model and Send/Stop; the line saying where the answers come from is below the box. Buttons are an
 * icon (harness-chat-icon) and a text (harness-chat-button-text) that stays their name when a host hides it visually.
 *
 * Model text is never parsed as HTML: everything is built with createElement and textContent. In the answer,
 * [label](address) and bare addresses become links (class harness-chat-link) opening in a new tab; only absolute
 * http(s) addresses do, and the tooltip shows the full address.
 */
(function (global) {
    'use strict';

    const VISIBILITY_LABELS = { Full: 'Full', Summary: 'Summary', None: 'None' };

    const OWN_MODEL_PREFIX = 'own:';
    const MAX_SHOWN_NAME = 60;
    const MAX_MODEL_NAME = 200;

    // DiGi.Harness.Enums.ErrorCategory; the values are part of the event stream.
    const ERROR_CATEGORY = {
        Unavailable: 1,
        UpstreamFault: 2,
        MaxTokens: 4,
        MaxToolIterations: 5,
        KeyRefused: 7,
        LimitReached: 8,
        DailyLimit: 10,
        ModelNotFound: 11,
        TooManyRequests: 12,
        RequestRefused: 14,
    };

    // The errors and refusals another model can help with; the others concern the account, the text or this site.
    const MODEL_ERRORS = [
        ERROR_CATEGORY.Unavailable, ERROR_CATEGORY.UpstreamFault, ERROR_CATEGORY.KeyRefused, ERROR_CATEGORY.LimitReached,
        ERROR_CATEGORY.DailyLimit, ERROR_CATEGORY.ModelNotFound, ERROR_CATEGORY.TooManyRequests,
        ERROR_CATEGORY.RequestRefused,
    ];
    // Where the service's own words tell the user what to do; for DiGi's model they would be about DiGi's account.
    const OWN_DETAIL_ERRORS = [ERROR_CATEGORY.KeyRefused, ERROR_CATEGORY.LimitReached, ERROR_CATEGORY.ModelNotFound, ERROR_CATEGORY.TooManyRequests];
    const MODEL_REFUSALS = ['NotFound', 'ServiceRemoved', 'NotCloud', 'KeyUnreadable', 'NoDiGiModels', 'DailyLimit'];
    // These hold for all of the user's own models together, or for all of DiGi's: only a model of the other kind helps.
    const KIND_REFUSALS = ['NoDiGiModels', 'DailyLimit'];

    function isOwnModel(provider) {
        return !!provider && String(provider.Name).startsWith(OWN_MODEL_PREFIX);
    }

    function shortened(text) {
        const characters = Array.from(String(text || ''));
        return characters.length > MAX_SHOWN_NAME ? `${characters.slice(0, MAX_SHOWN_NAME - 1).join('')}…` : characters.join('');
    }

    // A name that could hide or fake something in the list is not offered at all.
    function isOffered(provider) {
        const model = String((provider && provider.Model) || '');
        return !!provider && !!provider.Name && model.length <= MAX_MODEL_NAME && !/[\u0000-\u001f\u007f-\u009f]/.test(model);
    }

    function providerText(provider) {
        const name = provider.DisplayName || provider.Name;
        if (!isOwnModel(provider)) {
            return name;
        }

        return provider.Unusable ? `${name}: ${provider.Unusable}` : `${name} · ${shortened(provider.Model)}`;
    }

    function waitText(seconds) {
        if (!(seconds > 0)) {
            return 'Try again in a moment.';
        }

        if (seconds > 120) {
            return `Try again in ${Math.ceil(seconds / 60)} minutes.`;
        }

        return `Try again in ${seconds} second${seconds === 1 ? '' : 's'}.`;
    }

    // What the panel says for an ErrorEvent. The user's own model and DiGi's differ: a user can do nothing about DiGi's key.
    function errorText(event, provider) {
        const isOwn = isOwnModel(provider);
        const service = (provider && provider.Service) || (isOwn ? 'The service' : "DiGi's model");
        switch (event.ErrorCategory) {
            case ERROR_CATEGORY.KeyRefused:
                return isOwn
                    ? `${service} refused your key. Replace it in Settings → Integrations.`
                    : "DiGi's model is not available at the moment. Try again later, or choose another model.";
            case ERROR_CATEGORY.LimitReached:
                return isOwn
                    ? `Your ${service} account has reached its limit. Check it there, or choose another model.`
                    : "DiGi's model has reached its limit. Try again later, or choose another model.";
            case ERROR_CATEGORY.TooManyRequests:
                return `${service} asks to wait. ${waitText(event.RetryAfterSeconds)}`;
            case ERROR_CATEGORY.Unavailable:
            case ERROR_CATEGORY.UpstreamFault:
                return `${service} has a problem at the moment. Try again later, or choose another model.`;
            case ERROR_CATEGORY.RequestRefused:
                return `${service} refused this request, and sending it again will not help. A shorter message, a new chat or another model may.`;
            case ERROR_CATEGORY.ModelNotFound:
                return isOwn
                    ? `${service} no longer offers this model. Choose another one in Settings → Integrations.`
                    : "DiGi's model is no longer offered. Choose another model.";
            case ERROR_CATEGORY.MaxTokens:
                return "The model's answer was incomplete. It reached the maximum length.";
            case ERROR_CATEGORY.MaxToolIterations:
                return "The model's answer was incomplete. It used all the steps it may take.";
            default:
                return event.Message || 'The assistant failed.';
        }
    }

    // The service's own words under the panel's text, or null when they say nothing more.
    function errorDetail(event, provider) {
        const isShown = event.ErrorCategory === ERROR_CATEGORY.UpstreamFault
            || event.ErrorCategory === ERROR_CATEGORY.RequestRefused
            || (isOwnModel(provider) && OWN_DETAIL_ERRORS.indexOf(event.ErrorCategory) >= 0);
        return (isShown && event.Message) || null;
    }

    function typeName(jsonObject) {
        const value = jsonObject && jsonObject._type;
        if (typeof value !== 'string') {
            return '';
        }

        const fullName = value.split(',')[0];
        return fullName.substring(fullName.lastIndexOf('.') + 1);
    }

    function element(tagName, className, text) {
        const result = document.createElement(tagName);
        if (className) {
            result.className = className;
        }

        if (text !== undefined && text !== null) {
            result.textContent = text;
        }

        return result;
    }

    // The line icons of the buttons, on a 24 x 24 grid.
    const ICONS = {
        New: ['M12 20h9', 'M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z'],
        Export: ['M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4', 'm7 10 5 5 5-5', 'M12 15V3'],
        Send: ['M12 19V5', 'm5 12 7-7 7 7'],
        Stop: ['M7 7h10v10H7Z'],
    };

    // Shows an icon and a text on a button; the text is its accessible name.
    function setButton(button, paths, text) {
        const namespace = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(namespace, 'svg');
        svg.setAttribute('class', 'harness-chat-icon');
        svg.setAttribute('viewBox', '0 0 24 24');
        svg.setAttribute('width', '16');
        svg.setAttribute('height', '16');
        svg.setAttribute('fill', 'none');
        svg.setAttribute('stroke', 'currentColor');
        svg.setAttribute('stroke-width', '2');
        svg.setAttribute('stroke-linecap', 'round');
        svg.setAttribute('stroke-linejoin', 'round');
        svg.setAttribute('aria-hidden', 'true');
        paths.forEach(x => {
            const path = document.createElementNS(namespace, 'path');
            path.setAttribute('d', x);
            svg.appendChild(path);
        });

        button.textContent = '';
        button.appendChild(svg);
        button.appendChild(element('span', 'harness-chat-button-text', text));
    }

    function formatSeconds(milliseconds) {
        if (!(milliseconds >= 0)) {
            return '';
        }

        return milliseconds < 10000 ? `${(milliseconds / 1000).toFixed(1)} s` : `${Math.round(milliseconds / 1000)} s`;
    }

    function formatTokens(count) {
        if (!(count > 0)) {
            return '0';
        }

        return count >= 1000 ? `${(count / 1000).toFixed(1)}k` : String(count);
    }

    function readStorage(storage, key) {
        try {
            return storage.getItem(key);
        } catch (error) {
            return null;
        }
    }

    function writeStorage(storage, key, value) {
        try {
            if (value === null || value === undefined) {
                storage.removeItem(key);
            } else {
                storage.setItem(key, value);
            }
        } catch (error) {
            // Storage can be unavailable (private mode, blocked site data); the chat works without it.
        }
    }

    // --- Minimal, safe markdown: paragraphs, headings, lists, code, bold, italic, inline code, links, tables. ---

    // A link that opens in a new tab, or null for anything but an absolute http(s) address. The tooltip shows
    // where it really goes: the label is model text and can say something else.
    function createLink(address) {
        let url;
        try {
            url = new URL(address);
        } catch (error) {
            return null;
        }

        if (url.protocol !== 'http:' && url.protocol !== 'https:') {
            return null;
        }

        const result = element('a', 'harness-chat-link');
        result.href = url.href;
        result.target = '_blank';
        result.rel = 'noopener noreferrer';
        result.title = url.href;
        return result;
    }

    function appendInline(parent, text, insideLink) {
        // At one position the first alternative wins: `code`, [label](address), **bold**, *italic*, bare address.
        // An address may hold parentheses in pairs (one level), so the ")" closing a sentence stays outside it.
        const pattern = /(`[^`]+`)|\[((?:[^[\]]|\[[^[\]]*\])+)\]\(\s*(https?:\/\/(?:[^\s()]|\([^\s()]*\))+)\s*\)|\*\*([^*]+)\*\*|\*([^*\s][^*]*)\*|(https?:\/\/(?:[^\s()<>[\]"`*|”“’»]|\([^\s()<>"`*|]*\))+)/gi;
        let index = 0;
        let match;
        while ((match = pattern.exec(text)) !== null) {
            if (match.index > index) {
                parent.appendChild(document.createTextNode(text.substring(index, match.index)));
            }

            const [, code, label, labelAddress, bold, italic, bareAddress] = match;
            let token = match[0];
            if (code) {
                parent.appendChild(element('code', null, token.substring(1, token.length - 1)));
            } else if (bold || italic) {
                const emphasis = element(bold ? 'strong' : 'em');
                appendInline(emphasis, bold || italic, insideLink);
                parent.appendChild(emphasis);
            } else {
                // Punctuation after a bare address belongs to the sentence; it is appended with the text that follows.
                if (bareAddress) {
                    token = bareAddress.replace(/[.,;:!?']+$/, '');
                }

                const link = insideLink ? null : createLink(bareAddress ? token : labelAddress);
                if (!link) {
                    parent.appendChild(document.createTextNode(token));
                } else {
                    if (bareAddress) {
                        link.textContent = token;
                    } else {
                        appendInline(link, label, true);
                    }

                    parent.appendChild(link);
                }
            }

            index = match.index + token.length;
        }

        if (index < text.length) {
            parent.appendChild(document.createTextNode(text.substring(index)));
        }
    }

    function isTableSeparator(line) {
        return /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(line);
    }

    function tableCells(line) {
        let trimmed = line.trim();
        if (trimmed.startsWith('|')) {
            trimmed = trimmed.substring(1);
        }

        if (trimmed.endsWith('|')) {
            trimmed = trimmed.substring(0, trimmed.length - 1);
        }

        return trimmed.split('|').map(x => x.trim());
    }

    function renderMarkdown(container, text) {
        container.textContent = '';
        const lines = (text || '').replace(/\r\n/g, '\n').split('\n');
        let index = 0;
        let paragraph = [];

        function flushParagraph() {
            if (paragraph.length === 0) {
                return;
            }

            const p = element('p');
            paragraph.forEach((line, lineIndex) => {
                if (lineIndex > 0) {
                    p.appendChild(document.createElement('br'));
                }

                appendInline(p, line);
            });
            container.appendChild(p);
            paragraph = [];
        }

        while (index < lines.length) {
            const line = lines[index];

            if (line.trim().startsWith('```')) {
                flushParagraph();
                const code = [];
                index++;
                while (index < lines.length && !lines[index].trim().startsWith('```')) {
                    code.push(lines[index]);
                    index++;
                }

                index++;
                const pre = element('pre');
                pre.appendChild(element('code', null, code.join('\n')));
                container.appendChild(pre);
                continue;
            }

            const heading = /^(#{1,4})\s+(.*)$/.exec(line);
            if (heading) {
                flushParagraph();
                const h = element(`h${Math.min(heading[1].length + 2, 6)}`);
                appendInline(h, heading[2]);
                container.appendChild(h);
                index++;
                continue;
            }

            if (line.includes('|') && index + 1 < lines.length && isTableSeparator(lines[index + 1])) {
                flushParagraph();
                const wrapper = element('div', 'harness-chat-table');
                const table = element('table');
                const thead = element('thead');
                const headerRow = element('tr');
                tableCells(line).forEach(cell => {
                    const th = element('th');
                    appendInline(th, cell);
                    headerRow.appendChild(th);
                });
                thead.appendChild(headerRow);
                table.appendChild(thead);
                const tbody = element('tbody');
                index += 2;
                while (index < lines.length && lines[index].includes('|') && lines[index].trim() !== '') {
                    const row = element('tr');
                    tableCells(lines[index]).forEach(cell => {
                        const td = element('td');
                        appendInline(td, cell);
                        row.appendChild(td);
                    });
                    tbody.appendChild(row);
                    index++;
                }

                table.appendChild(tbody);
                wrapper.appendChild(table);
                container.appendChild(wrapper);
                continue;
            }

            const bullet = /^\s*[-*•]\s+(.*)$/.exec(line);
            const numbered = /^\s*\d+[.)]\s+(.*)$/.exec(line);
            if (bullet || numbered) {
                flushParagraph();
                const list = element(bullet ? 'ul' : 'ol');
                while (index < lines.length) {
                    const item = bullet ? /^\s*[-*•]\s+(.*)$/.exec(lines[index]) : /^\s*\d+[.)]\s+(.*)$/.exec(lines[index]);
                    if (!item) {
                        break;
                    }

                    const li = element('li');
                    appendInline(li, item[1]);
                    list.appendChild(li);
                    index++;
                }

                container.appendChild(list);
                continue;
            }

            if (line.trim() === '') {
                flushParagraph();
            } else {
                paragraph.push(line);
            }

            index++;
        }

        flushParagraph();
    }

    // --- Server-sent events over fetch (EventSource cannot POST). ---

    async function readEvents(response, onEvent) {
        const reader = response.body.getReader();
        const decoder = new TextDecoder('utf-8');
        let buffer = '';

        function dispatch(block) {
            const data = block
                .split('\n')
                .filter(line => line.startsWith('data:'))
                .map(line => line.substring(5).replace(/^ /, ''))
                .join('\n');

            if (data.length === 0) {
                return;
            }

            try {
                onEvent(JSON.parse(data));
            } catch (error) {
                console.warn('Harness chat: an event could not be read.', error);
            }
        }

        for (;;) {
            const { done, value } = await reader.read();
            if (done) {
                break;
            }

            buffer += decoder.decode(value, { stream: true }).replace(/\r\n/g, '\n');
            let separator;
            while ((separator = buffer.indexOf('\n\n')) >= 0) {
                dispatch(buffer.substring(0, separator));
                buffer = buffer.substring(separator + 2);
            }
        }

        buffer += decoder.decode();
        if (buffer.trim().length > 0) {
            dispatch(buffer);
        }
    }

    // --- The widget. ---

    function create(container, options) {
        const settings = Object.assign({
            baseUrl: '/harness/harnesschat',
            fetch: (url, init) => global.fetch(url, init),
            storageKey: 'digi.harness',
            title: 'Assistant',
            placeholder: 'Ask a question…',
            emptyText: 'Ask about the data. The assistant answers by calling the API and shows each call it makes.',
            clientTools: null,
            resolveProviders: null,
        }, options || {});

        const clientTools = settings.clientTools && Array.isArray(settings.clientTools.definitions) && typeof settings.clientTools.run === 'function'
            ? settings.clientTools
            : null;

        const choiceKey = `${settings.storageKey}.choice`;
        const sessionId_Stored = readStorage(global.sessionStorage, `${settings.storageKey}.session`);
        const state = {
            configuration: null,
            sessionId: sessionId_Stored,
            // A stored chat whose model is not known yet.
            unread: !!sessionId_Stored,
            providerName: sessionId_Stored ? null : readStorage(global.sessionStorage, choiceKey),
            choice: 0,
            thinkingVisibility: readStorage(global.localStorage, `${settings.storageKey}.thinking`) || 'Summary',
            abortController: null,
            running: false,
            exporting: false,
        };

        if (!VISIBILITY_LABELS[state.thinkingVisibility]) {
            state.thinkingVisibility = 'Summary';
        }

        // Written by earlier versions; a new chat now takes the account's default.
        writeStorage(global.localStorage, `${settings.storageKey}.provider`, null);

        // Layout.
        container.classList.add('harness-chat');
        container.textContent = '';

        const header = element('div', 'harness-chat-header');
        const title = element('div', 'harness-chat-title', settings.title);
        const actions = element('div', 'harness-chat-actions');

        const providerLabel = element('label', 'harness-chat-field harness-chat-field-model');
        providerLabel.appendChild(element('span', 'harness-chat-field-label', 'Model'));
        const providerSelect = element('select', 'harness-chat-select');
        providerSelect.setAttribute('aria-label', 'Model');
        providerLabel.appendChild(providerSelect);

        const visibilityLabel = element('label', 'harness-chat-field harness-chat-field-thinking');
        visibilityLabel.appendChild(element('span', 'harness-chat-field-label', 'Thinking'));
        const visibilitySelect = element('select', 'harness-chat-select');
        visibilitySelect.setAttribute('aria-label', 'Thinking visibility');
        Object.keys(VISIBILITY_LABELS).forEach(key => {
            const option = element('option', null, VISIBILITY_LABELS[key]);
            option.value = key;
            visibilitySelect.appendChild(option);
        });
        visibilitySelect.value = state.thinkingVisibility;
        visibilityLabel.appendChild(visibilitySelect);

        const newButton = element('button', 'harness-chat-new');
        newButton.type = 'button';
        newButton.title = 'New chat';
        setButton(newButton, ICONS.New, 'New chat');

        const exportButton = element('button', 'harness-chat-export');
        exportButton.type = 'button';
        setButton(exportButton, ICONS.Export, 'Export');
        exportButton.title = 'Export this chat to a JSON file';
        exportButton.disabled = true;

        actions.appendChild(newButton);
        actions.appendChild(exportButton);
        header.appendChild(title);
        header.appendChild(actions);

        // Always says which company gets the conversation.
        const destination = element('div', 'harness-chat-destination');
        destination.setAttribute('aria-live', 'polite');
        destination.hidden = true;

        const log = element('div', 'harness-chat-log');
        log.setAttribute('role', 'log');
        log.setAttribute('aria-live', 'polite');

        const status = element('div', 'harness-chat-status');
        status.setAttribute('aria-live', 'polite');

        const form = element('form', 'harness-chat-composer');
        const input = element('textarea', 'harness-chat-input');
        input.rows = 2;
        input.placeholder = settings.placeholder;
        input.setAttribute('aria-label', 'Message');
        input.maxLength = 8000;
        const sendButton = element('button', 'harness-chat-send');
        sendButton.type = 'submit';
        sendButton.title = 'Send';
        setButton(sendButton, ICONS.Send, 'Send');
        const bar = element('div', 'harness-chat-composer-bar');
        bar.appendChild(visibilityLabel);
        bar.appendChild(providerLabel);
        bar.appendChild(sendButton);
        form.appendChild(input);
        form.appendChild(bar);

        // Export dialog: the mode is asked every time and always starts on 'Messages only'.
        const exportDialog = element('dialog', 'harness-chat-export-dialog');
        exportDialog.setAttribute('aria-label', 'Export chat');
        const exportForm = element('form', 'harness-chat-export-form');
        exportForm.appendChild(element('div', 'harness-chat-export-title', 'Export chat'));
        const exportOptions = element('fieldset', 'harness-chat-export-options');
        exportOptions.appendChild(element('legend', 'harness-chat-export-legend', 'Include'));
        const exportRadios = [
            { value: 'Messages', label: 'Messages only', hint: 'Your questions and the assistant’s answers.' },
            { value: 'Full', label: 'Full', hint: 'Also the complete thinking, tool calls and tool results — for sharing with an AI model to fix bugs or optimise the assistant.' },
        ].map(option => {
            const optionLabel = element('label', 'harness-chat-export-option');
            const radio = element('input', 'harness-chat-export-radio');
            radio.type = 'radio';
            radio.name = 'harness-chat-export-mode';
            radio.value = option.value;
            const optionText = element('span', 'harness-chat-export-option-text');
            optionText.appendChild(element('span', 'harness-chat-export-option-label', option.label));
            optionText.appendChild(element('span', 'harness-chat-export-option-hint', option.hint));
            optionLabel.appendChild(radio);
            optionLabel.appendChild(optionText);
            exportOptions.appendChild(optionLabel);
            return radio;
        });
        exportForm.appendChild(exportOptions);
        const exportError = element('div', 'harness-chat-export-error');
        exportError.setAttribute('role', 'alert');
        exportError.hidden = true;
        exportForm.appendChild(exportError);
        const exportActions = element('div', 'harness-chat-export-actions');
        const exportCancelButton = element('button', 'harness-chat-export-cancel', 'Cancel');
        exportCancelButton.type = 'button';
        const exportConfirmButton = element('button', 'harness-chat-export-confirm', 'Export');
        exportConfirmButton.type = 'submit';
        exportActions.appendChild(exportCancelButton);
        exportActions.appendChild(exportConfirmButton);
        exportForm.appendChild(exportActions);
        exportDialog.appendChild(exportForm);

        container.appendChild(header);
        container.appendChild(log);
        container.appendChild(status);
        container.appendChild(form);
        container.appendChild(destination);
        container.appendChild(exportDialog);

        function setStatus(text, isError) {
            status.textContent = text || '';
            status.classList.toggle('harness-chat-status-error', !!isError);
        }

        function scrollToEnd() {
            log.scrollTop = log.scrollHeight;
        }

        function showEmpty() {
            if (log.childElementCount === 0) {
                log.appendChild(element('div', 'harness-chat-empty', settings.emptyText));
            }
        }

        function clearLog() {
            log.textContent = '';
            showEmpty();
        }

        function setRunning(running) {
            state.running = running;
            sendButton.title = running ? 'Stop' : 'Send';
            setButton(sendButton, running ? ICONS.Stop : ICONS.Send, sendButton.title);
            sendButton.classList.toggle('harness-chat-stop', running);
            input.disabled = running;
            providerSelect.disabled = running;
            visibilitySelect.disabled = running;
            newButton.disabled = running;
            container.classList.toggle('harness-chat-running', running);
            updateExportButton();
        }

        function updateExportButton() {
            exportButton.disabled = !state.sessionId || state.running || state.exporting;
        }

        function appendUserMessage(text) {
            const empty = log.querySelector('.harness-chat-empty');
            if (empty) {
                empty.remove();
            }

            const message = element('div', 'harness-chat-message harness-chat-message-user');
            message.appendChild(element('div', 'harness-chat-bubble', text));
            log.appendChild(message);
            scrollToEnd();
        }

        // One assistant turn: thinking, tool calls, answer, and a footer with the metrics.
        function createTurnView() {
            const empty = log.querySelector('.harness-chat-empty');
            if (empty) {
                empty.remove();
            }

            const message = element('div', 'harness-chat-message harness-chat-message-assistant');
            const thinking = element('details', 'harness-chat-thinking');
            thinking.hidden = true;
            const thinkingSummary = element('summary', null, 'Thinking');
            const thinkingBody = element('div', 'harness-chat-thinking-body');
            thinking.appendChild(thinkingSummary);
            thinking.appendChild(thinkingBody);

            const tools = element('div', 'harness-chat-tools');
            tools.hidden = true;

            const answer = element('div', 'harness-chat-answer');
            const footer = element('div', 'harness-chat-footer');

            message.appendChild(thinking);
            message.appendChild(tools);
            message.appendChild(answer);
            message.appendChild(footer);
            log.appendChild(message);

            const view = {
                answerText: '',
                thinkingFullText: null,
                toolCalls: {},
                renderPending: false,
                step: 0,
                activeTool: null,
                addThinkingDelta(text) {
                    thinking.hidden = false;
                    if (view.thinkingFullText === null) {
                        view.thinkingFullText = element('div', 'harness-chat-thinking-text');
                        thinkingBody.appendChild(view.thinkingFullText);
                    }

                    view.thinkingFullText.textContent += text;
                },
                addThinkingLine(text) {
                    thinking.hidden = false;
                    view.thinkingFullText = null;
                    thinkingBody.appendChild(element('div', 'harness-chat-thinking-line', text));
                },
                endThinkingBlock() {
                    view.thinkingFullText = null;
                },
                addText(text) {
                    view.answerText += text;
                    if (!view.renderPending) {
                        view.renderPending = true;
                        global.requestAnimationFrame(() => {
                            view.renderPending = false;
                            renderMarkdown(answer, view.answerText);
                            scrollToEnd();
                        });
                    }
                },
                startTool(id, name, inputJson) {
                    tools.hidden = false;
                    const item = element('details', 'harness-chat-tool harness-chat-tool-running');
                    const summary = element('summary');
                    let label = name || 'tool';
                    let parsed = null;
                    try {
                        parsed = inputJson ? JSON.parse(inputJson) : null;
                    } catch (error) {
                        parsed = null;
                    }

                    if (parsed && parsed.path) {
                        label = `${parsed.method || ''} ${parsed.path}`.trim();
                    }

                    summary.appendChild(element('span', 'harness-chat-tool-name', name || 'tool'));
                    summary.appendChild(element('span', 'harness-chat-tool-label', label));
                    const metrics = element('span', 'harness-chat-tool-metrics', '…');
                    summary.appendChild(metrics);
                    item.appendChild(summary);
                    item.appendChild(element('pre', 'harness-chat-tool-input', parsed ? JSON.stringify(parsed, null, 2) : (inputJson || '')));
                    tools.appendChild(item);
                    view.toolCalls[id] = { item, metrics };
                    view.activeTool = label;
                },
                markClientTool(id) {
                    const toolCall = view.toolCalls[id];
                    if (toolCall) {
                        toolCall.item.classList.add('harness-chat-tool-client');
                        toolCall.metrics.textContent = 'in the page…';
                    }
                },
                markClientToolStale(id) {
                    const toolCall = view.toolCalls[id];
                    if (toolCall) {
                        toolCall.item.classList.remove('harness-chat-tool-running');
                        toolCall.item.classList.add('harness-chat-tool-stale');
                        toolCall.metrics.textContent = 'applied after stop';
                    }
                },
                endTool(id, isError, durationMilliseconds, characters, truncated) {
                    const toolCall = view.toolCalls[id];
                    if (!toolCall) {
                        return;
                    }

                    toolCall.item.classList.remove('harness-chat-tool-running');
                    toolCall.item.classList.add(isError ? 'harness-chat-tool-error' : 'harness-chat-tool-ok');
                    const parts = [isError ? 'failed' : 'ok', formatSeconds(durationMilliseconds)];
                    if (characters > 0) {
                        parts.push(`${formatTokens(characters)} chars${truncated ? ', truncated' : ''}`);
                    }

                    toolCall.metrics.textContent = parts.filter(Boolean).join(' · ');
                },
                showError(text, offerModels, detail, isDetailOpen) {
                    const error = element('div', 'harness-chat-error');
                    error.appendChild(element('div', 'harness-chat-error-text', text));
                    if (detail) {
                        const details = element('details', 'harness-chat-error-detail');
                        details.open = !!isDetailOpen;
                        details.appendChild(element('summary', null, 'Details'));
                        details.appendChild(element('div', null, detail));
                        error.appendChild(details);
                    }

                    if (offerModels) {
                        const button = element('button', 'harness-chat-choose', 'Choose another model');
                        button.type = 'button';
                        button.title = 'Another model starts a new chat';
                        button.addEventListener('click', openPicker);
                        error.appendChild(button);
                    }

                    message.appendChild(error);
                },
                complete(turnResult, elapsedMilliseconds) {
                    renderMarkdown(answer, view.answerText);
                    if (!view.answerText && !answer.childElementCount) {
                        answer.hidden = true;
                    }

                    const parts = [];
                    if (turnResult) {
                        parts.push(`${turnResult.Steps || 0} step${turnResult.Steps === 1 ? '' : 's'}`);
                        parts.push(`${turnResult.ToolCalls || 0} tool call${turnResult.ToolCalls === 1 ? '' : 's'}`);
                        parts.push(formatSeconds(turnResult.TotalMilliseconds || elapsedMilliseconds));
                        const usage = turnResult.Usage;
                        if (usage) {
                            const input = (usage.InputTokens || 0) + (usage.CacheReadInputTokens || 0) + (usage.CacheCreationInputTokens || 0);
                            parts.push(`${formatTokens(input)} in / ${formatTokens(usage.OutputTokens || 0)} out tokens`);
                        }
                    } else if (elapsedMilliseconds) {
                        parts.push(formatSeconds(elapsedMilliseconds));
                    }

                    footer.textContent = parts.join(' · ');
                    scrollToEnd();
                },
            };

            return view;
        }

        function renderTranscript(conversation) {
            log.textContent = '';
            const messages = (conversation && conversation.Messages) || [];
            let view = null;
            const toolNames = {};

            messages.forEach(message => {
                const contents = message.Contents || [];
                const isUser = message.Role === 1 || message.Role === 'User';
                const toolResults = contents.filter(x => typeName(x) === 'ToolResultContent');

                if (isUser && toolResults.length === contents.length && view) {
                    toolResults.forEach(x => view.endTool(x.ToolUseId, !!x.IsError, -1, 0, false));
                    return;
                }

                if (isUser) {
                    const text = contents.filter(x => typeName(x) === 'TextContent').map(x => x.Text || '').join('\n\n');
                    if (text) {
                        if (view) {
                            view.complete(null, 0);
                        }

                        view = null;
                        appendUserMessage(text);
                    }

                    return;
                }

                if (!view) {
                    view = createTurnView();
                }

                contents.forEach(content => {
                    switch (typeName(content)) {
                        case 'ThinkingContent':
                            if (content.Text) {
                                if (state.thinkingVisibility === 'Full') {
                                    view.addThinkingDelta(content.Text);
                                    view.endThinkingBlock();
                                } else {
                                    view.addThinkingLine(content.Text);
                                }
                            }

                            break;
                        case 'TextContent':
                            view.answerText += (view.answerText ? '\n\n' : '') + (content.Text || '');
                            break;
                        case 'ToolUseContent':
                            toolNames[content.Id] = content.Name;
                            view.startTool(content.Id, content.Name, content.InputJson);
                            break;
                        default:
                            break;
                    }
                });
            });

            if (view) {
                view.complete(null, 0);
            }

            showEmpty();
            scrollToEnd();
        }

        async function request(path, init) {
            return settings.fetch(`${settings.baseUrl}${path}`, Object.assign({ credentials: 'same-origin' }, init || {}));
        }

        function providers() {
            return ((state.configuration && state.configuration.Providers) || []).filter(isOffered);
        }

        function currentProvider() {
            return providers().find(x => x.Name === state.providerName) || null;
        }

        function hasOtherModel(isOtherKind) {
            const isOwn = isOwnModel({ Name: state.providerName });
            return providers().some(x => !x.Unusable && x.Name !== state.providerName && (!isOtherKind || isOwnModel(x) !== isOwn));
        }

        function openPicker() {
            if (providerSelect.disabled) {
                return;
            }

            providerSelect.focus();
            try {
                providerSelect.showPicker();
            } catch (error) {
                // Not every browser has it; the focused list opens with a key or a click.
            }
        }

        function renderProviders() {
            providerSelect.textContent = '';
            providers().forEach(provider => {
                const option = element('option', null, providerText(provider));
                option.value = provider.Name;
                option.title = provider.Model || '';
                option.disabled = !!provider.Unusable;
                providerSelect.appendChild(option);
            });

            const provider = currentProvider();
            if (state.providerName && !provider) {
                // Kept in the list, so the picker does not show a model the chat is not using.
                const option = element('option', null, 'Removed model');
                option.value = state.providerName;
                option.disabled = true;
                providerSelect.appendChild(option);
            }

            providerSelect.value = state.providerName || '';
            providerLabel.hidden = providerSelect.options.length < 2;

            destination.textContent = '';
            const unusables = providers().filter(x => x.Unusable);
            const showUnusable = !state.providerName && !state.unread && providers().length > 0 && unusables.length === providers().length;
            destination.hidden = !state.providerName && !showUnusable;
            destination.classList.toggle('harness-chat-destination-error', showUnusable || !provider || !!provider.Unusable);
            if (state.providerName && !provider) {
                destination.textContent = 'This model was removed. Choose another one.';
            } else if (showUnusable) {
                // No model can be chosen: each offered one says why, so the panel never goes quiet.
                unusables.forEach(x => {
                    destination.appendChild(element('div', null, `${x.DisplayName || x.Name}: ${x.Unusable}`));
                });
            } else if (provider && provider.Unusable) {
                destination.textContent = `${provider.DisplayName || provider.Name}: ${provider.Unusable}`;
            } else if (provider) {
                let where = `DiGi's model ${provider.DisplayName || provider.Name}`;
                if (provider.Service) {
                    where = isOwnModel(provider) ? `your ${provider.Service} account` : `DiGi's model at ${provider.Service}`;
                }

                destination.appendChild(document.createTextNode('Answers come from '));
                destination.appendChild(element('strong', null, where));
                destination.appendChild(document.createTextNode(provider.ChatOnly ? '. This model cannot use tools: chat only.' : '.'));
            }
        }

        function selectDefault() {
            const usable = providers().find(x => !x.Unusable);
            state.providerName = (state.configuration && state.configuration.DefaultProviderName) || (usable && usable.Name) || null;
            renderProviders();
        }

        async function loadConfiguration() {
            let response;
            try {
                response = await request('/configuration', { method: 'GET', headers: { Accept: 'application/json' } });
            } catch (error) {
                return null;
            }

            if (!response.ok) {
                return null;
            }

            const configuration = await response.json();
            state.configuration = configuration;
            if (state.providerName || state.unread) {
                renderProviders();
            } else {
                selectDefault();
            }

            completeProviders(configuration);
            return configuration;
        }

        // Not awaited: what the host adds changes a label, and a slow host must not hold up the chat.
        async function completeProviders(configuration) {
            if (typeof settings.resolveProviders !== 'function') {
                return;
            }

            try {
                const providers_Listed = configuration.Providers || [];
                const providers_Resolved = await settings.resolveProviders(providers_Listed);
                if (state.configuration === configuration && JSON.stringify(providers_Resolved) !== JSON.stringify(providers_Listed)) {
                    configuration.Providers = providers_Resolved;
                    renderProviders();
                }
            } catch (error) {
                console.warn('Harness chat: the list of models could not be completed.', error);
            }
        }

        async function createSession() {
            const response = await request('/sessions', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify({ Provider: state.providerName }),
            });

            if (!response.ok) {
                const refusal = await readRefusal(response);
                const error = new Error(refusal.text);
                error.reason = refusal.reason;
                throw error;
            }

            const session = await response.json();
            state.sessionId = session.Id;
            state.unread = false;
            writeStorage(global.sessionStorage, choiceKey, null);
            if (session.ProviderName && session.ProviderName !== state.providerName) {
                state.providerName = session.ProviderName;
                renderProviders();
            }

            writeStorage(global.sessionStorage, `${settings.storageKey}.session`, state.sessionId);
            updateExportButton();
            return session;
        }

        async function restoreSession() {
            if (!state.sessionId) {
                clearLog();
                return;
            }

            const sessionId = state.sessionId;
            let response;
            try {
                response = await request(`/sessions/${encodeURIComponent(sessionId)}?thinkingvisibility=${encodeURIComponent(state.thinkingVisibility)}`, { method: 'GET', headers: { Accept: 'application/json' } });
            } catch (error) {
                if (state.sessionId === sessionId) {
                    showUnread();
                }

                return;
            }

            // Another model or New chat was chosen meanwhile.
            if (state.sessionId !== sessionId) {
                return;
            }

            if (!response.ok) {
                if (response.status === 404) {
                    state.sessionId = null;
                    state.unread = false;
                    if (!state.providerName) {
                        selectDefault();
                    }

                    writeStorage(global.sessionStorage, `${settings.storageKey}.session`, null);
                    updateExportButton();
                    clearLog();
                    return;
                }

                // Any other answer is a fault, not a lost chat: the chat stays and the server's reason is shown.
                const refusal = await readRefusal(response);
                if (state.sessionId === sessionId) {
                    showUnread(refusal.text);
                }

                return;
            }

            const data = await response.json();
            const conversation = Array.isArray(data) ? data[0] : data;
            if (state.sessionId !== sessionId) {
                return;
            }

            state.unread = false;
            if (conversation && conversation.ProviderName) {
                state.providerName = conversation.ProviderName;
                renderProviders();
            }

            renderTranscript(conversation);
        }

        // The chat is still on the server, but its text and its model are not known: neither is guessed.
        // The reason (a server refusal or the connection) is shown when there is one.
        function showUnread(reason) {
            state.unread = true;
            log.textContent = '';
            const error = element('div', 'harness-chat-error');
            error.appendChild(element('div', 'harness-chat-error-text', reason || 'Your chat could not be read. Check the connection.'));
            const button = element('button', 'harness-chat-choose', 'Try again');
            button.type = 'button';
            button.addEventListener('click', restoreSession);
            error.appendChild(button);
            log.appendChild(error);
        }

        // The server says why it refused (a limit, a removed model, no access); the status alone does not.
        async function readRefusal(response) {
            try {
                const refusal = await response.json();
                if (refusal && typeof refusal.Message === 'string' && refusal.Message) {
                    return { text: refusal.Message, reason: refusal.Reason || null };
                }
            } catch (error) {
                // No JSON body.
            }

            return { text: statusText(response.status), reason: null };
        }

        function statusText(statusCode) {
            switch (statusCode) {
                case 400: return 'The message could not be sent (empty or too long).';
                case 401: return 'Your session has ended. Sign in again to use the assistant.';
                case 404: return 'The chat has expired.';
                case 409: return 'The assistant is still answering the previous message.';
                case 503: return 'The assistant is not available right now.';
                default: return `The assistant could not be reached (HTTP ${statusCode}).`;
            }
        }

        async function startNewChat() {
            const sessionId = state.sessionId;
            state.sessionId = null;
            state.unread = false;
            writeStorage(global.sessionStorage, `${settings.storageKey}.session`, null);
            updateExportButton();
            clearLog();
            setStatus('');
            if (sessionId) {
                try {
                    await request(`/sessions/${encodeURIComponent(sessionId)}`, { method: 'DELETE' });
                } catch (error) {
                    // The session expires on its own.
                }
            }
        }

        async function send(text) {
            setRunning(true);
            appendUserMessage(text);
            const view = createTurnView();
            const startedAt = global.performance.now();
            let lastElapsed = 0;
            let step = 0;
            let completed = false;

            const timer = global.setInterval(() => {
                const elapsed = global.performance.now() - startedAt;
                const parts = [`Working… ${formatSeconds(elapsed)}`];
                if (step > 0) {
                    parts.push(`step ${step}`);
                }

                if (view.activeTool) {
                    parts.push(view.activeTool);
                }

                setStatus(parts.join(' · '));
            }, 100);

            state.abortController = new AbortController();
            const signal = state.abortController.signal;
            let clientQueue = Promise.resolve();
            let sessionId = null;
            let isModelRefused = false;

            function showRefusal(text, reason) {
                isModelRefused = MODEL_REFUSALS.indexOf(reason) >= 0;
                view.showError(text, isModelRefused && hasOtherModel(KIND_REFUSALS.indexOf(reason) >= 0));
            }

            try {
                if (!state.sessionId) {
                    await createSession();
                }

                let response = await postMessage(text);
                if (response.status === 404) {
                    await createSession();
                    view.showError('The previous chat had expired; this message starts a new one.');
                    response = await postMessage(text);
                }

                sessionId = state.sessionId;

                if (!response.ok || !response.body) {
                    const refusal = await readRefusal(response);
                    showRefusal(refusal.text, refusal.reason);
                    return;
                }

                await readEvents(response, event => {
                    lastElapsed = event.ElapsedMilliseconds || lastElapsed;
                    switch (typeName(event)) {
                        case 'StepStartedEvent':
                            step = event.Step;
                            view.activeTool = null;
                            break;
                        case 'TextDeltaEvent':
                            view.addText(event.Text || '');
                            break;
                        case 'ThinkingDeltaEvent':
                            view.addThinkingDelta(event.Text || '');
                            break;
                        case 'ThinkingSummaryEvent':
                            view.addThinkingLine(event.Text || '');
                            break;
                        case 'ToolCallStartedEvent':
                            view.endThinkingBlock();
                            view.startTool(event.ToolUseId, event.ToolName, event.InputJson);
                            break;
                        case 'ClientToolCallEvent':
                            view.markClientTool(event.ToolUseId);
                            clientQueue = clientQueue.then(() => runClientTool(sessionId, event, signal, view));
                            break;
                        case 'ToolCallCompletedEvent':
                            view.endTool(event.ToolUseId, !!event.IsError, event.DurationMilliseconds, event.Characters, !!event.Truncated);
                            view.activeTool = null;
                            break;
                        case 'ErrorEvent': {
                            // A model missing from the list is still the user's own or DiGi's by its name.
                            const provider = currentProvider() || { Name: state.providerName };
                            view.showError(
                                errorText(event, provider),
                                MODEL_ERRORS.indexOf(event.ErrorCategory) >= 0 && hasOtherModel(event.ErrorCategory === ERROR_CATEGORY.DailyLimit),
                                errorDetail(event, provider),
                                event.ErrorCategory === ERROR_CATEGORY.RequestRefused);
                            break;
                        }
                        case 'TurnCompletedEvent':
                            completed = true;
                            view.complete(event.TurnResult, lastElapsed);
                            break;
                        default:
                            break;
                    }

                    scrollToEnd();
                });

                if (!completed) {
                    view.showError('The answer stream ended early.');
                    view.complete(null, global.performance.now() - startedAt);
                }
            } catch (error) {
                if (error && error.name === 'AbortError') {
                    view.showError('Stopped.');
                } else {
                    showRefusal(error && error.message ? error.message : 'The assistant could not be reached.', error && error.reason);
                }

                view.complete(null, global.performance.now() - startedAt);
            } finally {
                global.clearInterval(timer);
                state.abortController = null;
                setRunning(false);
                setStatus('');
                input.focus();
                if (isModelRefused) {
                    // The list the picker offers is out of date.
                    loadConfiguration();
                }
            }
        }

        function fileName(contentDisposition) {
            const match = /filename\*?=(?:UTF-8'')?"?([^";]+)"?/i.exec(contentDisposition || '');
            return match ? decodeURIComponent(match[1]) : 'chat-export.json';
        }

        function exportStatusText(statusCode) {
            switch (statusCode) {
                case 404: return 'The chat has expired; start a new chat.';
                case 409: return 'The assistant is still answering; export once the reply has finished.';
                default: return statusText(statusCode);
            }
        }

        function openExportDialog() {
            if (!state.sessionId || state.running) {
                return;
            }

            exportRadios.forEach(radio => {
                radio.checked = radio.value === 'Messages';
            });
            exportError.hidden = true;
            exportError.textContent = '';
            exportConfirmButton.disabled = false;
            exportDialog.showModal();
            exportRadios[0].focus();
        }

        async function exportChat(mode) {
            state.exporting = true;
            updateExportButton();
            exportConfirmButton.disabled = true;
            exportError.hidden = true;

            try {
                const response = await request(`/sessions/${encodeURIComponent(state.sessionId)}/export?mode=${encodeURIComponent(mode)}`, { method: 'GET', headers: { Accept: 'application/json' } });
                if (!response.ok) {
                    exportError.textContent = exportStatusText(response.status);
                    exportError.hidden = false;
                    return;
                }

                const blob = await response.blob();
                const url = global.URL.createObjectURL(blob);
                const link = element('a');
                link.href = url;
                link.download = fileName(response.headers.get('Content-Disposition'));
                link.hidden = true;
                document.body.appendChild(link);
                link.click();
                link.remove();
                global.setTimeout(() => global.URL.revokeObjectURL(url), 0);
                exportDialog.close();
            } catch (error) {
                exportError.textContent = 'The chat could not be exported.';
                exportError.hidden = false;
            } finally {
                state.exporting = false;
                exportConfirmButton.disabled = false;
                updateExportButton();
            }
        }

        // Runs one client tool call and posts its answer; the queue in send() keeps the calls one at a time.
        async function runClientTool(sessionId, event, signal, view) {
            // A call not started before Stop never runs; one that already ran is still reported below.
            if (signal.aborted || !sessionId) {
                return;
            }

            let content;
            let isError = false;
            if (!clientTools) {
                content = 'This page offers no client tools.';
                isError = true;
            } else {
                let input = {};
                try {
                    input = event.InputJson ? JSON.parse(event.InputJson) : {};
                } catch (error) {
                    input = {};
                }

                try {
                    const result = await clientTools.run(event.Name, input);
                    content = result === undefined ? null : result;
                } catch (error) {
                    content = error && error.message ? error.message : String(error);
                    isError = true;
                }
            }

            try {
                const response = await request(`/sessions/${encodeURIComponent(sessionId)}/toolresults`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ ToolUseId: event.ToolUseId, Content: content, IsError: isError }),
                });

                if (response.status === 404) {
                    // The server no longer waits (Stop, timeout or a closed session): the change stays applied in the page.
                    view.markClientToolStale(event.ToolUseId);
                } else if (!response.ok) {
                    console.warn(`Harness chat: the answer to ${event.Name} was not taken (HTTP ${response.status}).`);
                }
            } catch (error) {
                console.warn('Harness chat: the answer to a client tool could not be sent.', error);
            }
        }

        function postMessage(text) {
            const body = { Text: text, ThinkingVisibility: state.thinkingVisibility };
            if (clientTools && clientTools.definitions.length > 0) {
                // Only the names travel: the model gets the host's own definitions.
                body.ClientTools = clientTools.definitions.map(x => (typeof x === 'string' ? x : x && x.name)).filter(Boolean);
            }

            return request(`/sessions/${encodeURIComponent(state.sessionId)}/messages`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'text/event-stream' },
                body: JSON.stringify(body),
                signal: state.abortController ? state.abortController.signal : undefined,
            });
        }

        form.addEventListener('submit', async event => {
            event.preventDefault();
            if (state.running) {
                if (state.abortController) {
                    state.abortController.abort();
                }

                return;
            }

            if (state.unread) {
                // The text stays in the box when the chat cannot be read or is gone: a new chat may run on another model.
                await restoreSession();
                if (state.unread || !state.sessionId || state.running) {
                    return;
                }
            }

            const text = input.value.trim();
            if (!text) {
                return;
            }

            input.value = '';
            send(text);
        });

        input.addEventListener('keydown', event => {
            if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
                event.preventDefault();
                form.requestSubmit();
            }
        });

        visibilitySelect.addEventListener('change', () => {
            state.thinkingVisibility = visibilitySelect.value;
            writeStorage(global.localStorage, `${settings.storageKey}.thinking`, state.thinkingVisibility);
            if (state.sessionId) {
                restoreSession();
            }
        });

        providerSelect.addEventListener('change', () => {
            state.choice++;
            state.providerName = providerSelect.value;
            writeStorage(global.sessionStorage, choiceKey, state.providerName);
            renderProviders();
            startNewChat();
        });

        newButton.addEventListener('click', () => {
            startNewChat();
            writeStorage(global.sessionStorage, choiceKey, null);
            selectDefault();
            input.focus();

            // The default may have been changed in Settings since; a choice or a message made meanwhile stands.
            const choice = ++state.choice;
            loadConfiguration().then(configuration => {
                if (configuration && choice === state.choice && !state.sessionId && !state.running) {
                    selectDefault();
                }
            });
        });

        exportButton.addEventListener('click', openExportDialog);

        exportCancelButton.addEventListener('click', () => {
            exportDialog.close();
        });

        exportForm.addEventListener('submit', event => {
            event.preventDefault();
            if (state.exporting || !state.sessionId) {
                return;
            }

            const checked = exportRadios.find(radio => radio.checked);
            exportChat(checked ? checked.value : 'Messages');
        });

        exportDialog.addEventListener('close', () => {
            if (!exportButton.disabled) {
                exportButton.focus();
            }
        });

        showEmpty();
        updateExportButton();

        return {
            element: container,
            loadConfiguration,
            restoreSession,
            focus() {
                input.focus();
            },
            isRunning() {
                return state.running;
            },
        };
    }

    global.DiGiHarnessChat = { create, renderMarkdown, errorText, errorDetail, providerText, isOffered };
})(window);
