"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
var react_1 = require("react");
var sample_base_1 = require("../common/sample-base");
var title_bar_1 = require("./title-bar");
require("./default.component.css");
var ej2_react_documenteditor_1 = require("@syncfusion/ej2-react-documenteditor");
var data_1 = require("./data");
var ej2_react_dropdowns_1 = require("@syncfusion/ej2-react-dropdowns");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_popups_1 = require("@syncfusion/ej2-popups");
var hostUrl = 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/';
var languageData = [
    { text: 'English', value: 1033 },
    { text: 'Spanish', value: 1034 },
];
var SpellCheck = function () {
    var containerRef = (0, react_1.useRef)(null);
    var languageRef = (0, react_1.useRef)(null);
    var removeUnderlineRef = (0, react_1.useRef)(null);
    var suggestionRef = (0, react_1.useRef)(null);
    var enableSpellRef = (0, react_1.useRef)(null);
    var titleBar;
    (0, react_1.useEffect)(function () {
        (0, sample_base_1.updateSampleSection)();
        rendereComplete();
    }, []);
    var onCreated = function () {
        var container = containerRef.current;
        if (!container)
            return;
        var spellChecker = container.documentEditor.spellChecker;
        var languageID = 1033;
        spellChecker.languageID = languageID;
        spellChecker.removeUnderline = false;
        spellChecker.allowSpellCheckAndSuggestion = true;
        container.documentEditor.open(JSON.stringify(data_1.englishSfdt));
        container.documentEditor.documentName = "Spell Checking";
        container.documentEditor.documentEditorSettings.showRuler = true;
        titleBar.updateDocumentTitle();
        container.documentChange = function () {
            titleBar.updateDocumentTitle();
            container.documentEditor.focusIn();
        };
        if (enableSpellRef.current) {
            var enabled = spellChecker.enableSpellCheck;
            enableSpellRef.current.checked = enabled;
            if (suggestionRef.current)
                suggestionRef.current.disabled = !enabled;
            if (removeUnderlineRef.current)
                removeUnderlineRef.current.disabled = !enabled;
        }
    };
    var onSelectionChange = function () {
        var container = containerRef.current;
        if (container.documentEditor.spellChecker.enableSpellCheck !== enableSpellRef.current.checked) {
            enableSpellRef.current.checked = container.documentEditor.spellChecker.enableSpellCheck;
            suggestionRef.current.disabled =
                removeUnderlineRef.current.disabled =
                    !enableSpellRef.current.checked;
        }
        if (container.documentEditor.spellChecker.removeUnderline === removeUnderlineRef.current.checked) {
            removeUnderlineRef.current.checked = !container.documentEditor.spellChecker.removeUnderline;
        }
    };
    var onLanguageSelect = function (e) {
        var container = containerRef.current;
        var val = parseInt((e.itemData && e.itemData.value) || e.value, 10);
        container.documentEditor.spellChecker.languageID = val;
        var langData;
        if (container.documentEditor.spellChecker.languageID === 1033) {
            langData = JSON.stringify(data_1.englishSfdt);
        }
        else {
            langData = JSON.stringify(data_1.spanishSfdt);
        }
        container.documentEditor.open(langData);
    };
    var onRemoveUnderlineChange = function (e) {
        var container = containerRef.current;
        container.documentEditor.spellChecker.removeUnderline = !e.checked;
    };
    var onSuggestionChange = function (e) {
        var container = containerRef.current;
        container.documentEditor.spellChecker.allowSpellCheckAndSuggestion = e.checked;
    };
    var onEnableSpellChange = function (e) {
        var container = containerRef.current;
        container.documentEditor.spellChecker.enableSpellCheck = e.checked;
        if (suggestionRef.current)
            suggestionRef.current.disabled = !e.checked;
        if (removeUnderlineRef.current)
            removeUnderlineRef.current.disabled = !e.checked;
    };
    var rendereComplete = function () {
        var container = containerRef.current;
        container.documentEditor.pageOutline = "#E0E0E0";
        container.documentEditor.acceptTab = true;
        container.documentEditor.resize();
        titleBar = new title_bar_1.TitleBar(document.getElementById("documenteditor_titlebar"), container.documentEditor, true);
        titleBar.showButtons(false);
    };
    var fileMenuItemClick = function (args) {
        if (args.item.id) {
            var value = args.item.id;
            var container = containerRef.current;
            var sampleName = container.documentEditor.documentName === '' ? 'sample' : container.documentEditor.documentName;
            switch (value) {
                case 'docx':
                    container.documentEditor.save(sampleName, 'Docx');
                    break;
                case 'sfdt':
                    container.documentEditor.save(sampleName, 'Sfdt');
                    break;
                case 'text':
                    container.documentEditor.save(sampleName, 'Txt');
                    break;
                case 'dotx':
                    container.documentEditor.save(sampleName, 'Dotx');
                    break;
                case 'pdf':
                    formatSave('Pdf');
                    break;
                case 'html':
                    formatSave('Html');
                    break;
                case 'odt':
                    formatSave('Odt');
                    break;
                case 'md':
                    formatSave('Md');
                    break;
                case 'rtf':
                    formatSave('Rtf');
                    break;
                case 'wordml':
                    formatSave('Xml');
                    break;
            }
        }
    };
    var formatSave = function (type) {
        var container = containerRef.current;
        (0, ej2_popups_1.createSpinner)({
            target: document.getElementById('container')
        });
        (0, ej2_popups_1.showSpinner)(document.getElementById('container'));
        var format = type;
        var url = container.documentEditor.serviceUrl + 'Export';
        var http = new XMLHttpRequest();
        http.open('POST', url);
        http.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
        http.responseType = 'blob';
        var sfdt = {
            Content: container.documentEditor.serialize(),
            Filename: container.documentEditor.documentName,
            Format: '.' + format,
        };
        http.onload = function () {
            if (http.status === 200) {
                var responseData = http.response;
                var blobUrl = URL.createObjectURL(responseData);
                var downloadLink = document.createElement('a');
                downloadLink.href = blobUrl;
                downloadLink.download = container.documentEditor.documentName + '.' + format.toLowerCase();
                document.body.appendChild(downloadLink);
                (0, ej2_popups_1.hideSpinner)(document.getElementById('container'));
                downloadLink.click();
                document.body.removeChild(downloadLink);
                URL.revokeObjectURL(blobUrl);
            }
            else {
                console.error('Request failed with status:', http.status);
                (0, ej2_popups_1.hideSpinner)(document.getElementById('container'));
            }
        };
        http.send(JSON.stringify(sfdt));
    };
    return (React.createElement("div", { className: 'control-pane' },
        React.createElement("div", { className: 'row' },
            React.createElement("div", { className: "col-lg-10 control-section", id: "target" },
                React.createElement("div", { id: "documenteditor_titlebar", className: "e-de-ctn-title" }),
                React.createElement("div", { id: "container", style: { "display": "block", "height": "calc(100vh - 230px)" } },
                    React.createElement(ej2_react_documenteditor_1.DocumentEditorContainerComponent, { id: "container", ref: containerRef, serviceUrl: hostUrl, enableSpellCheck: true, enableToolbar: true, toolbarMode: "Ribbon", height: '100%', created: onCreated, selectionChange: onSelectionChange, fileMenuItems: ['New', 'Open', {
                                text: 'Export',
                                id: 'custom_item',
                                iconCss: 'e-icons e-export',
                                items: [
                                    { id: 'sfdt', text: 'Syncfusion Document Text (*.sfdt)' },
                                    { id: 'docx', text: 'Word Document (*.docx)' },
                                    { id: 'dotx', text: 'Word Template (*.dotx)' },
                                    { id: 'text', text: 'Plain Text (*.txt)' },
                                    { id: 'pdf', text: 'PDF (*.pdf)' },
                                    { id: 'html', text: 'HyperText Markup Language (*.html)' },
                                    { id: 'rtf', text: 'Rich Text Format (*.rtf)' },
                                    { id: 'md', text: 'Markdown (*.md)' },
                                    { id: 'odt', text: 'OpenDocument Text (*.odt)' },
                                    { id: 'wordml', text: 'Word XML Document (*.xml)' }
                                ]
                            }, 'Print'], fileMenuItemClick: fileMenuItemClick },
                        React.createElement(ej2_react_documenteditor_1.Inject, { services: [ej2_react_documenteditor_1.Toolbar, ej2_react_documenteditor_1.Ribbon] })))),
            React.createElement("div", { className: "col-lg-2 property-section", style: { "display": "block", "height": "calc(100vh - 230px)" } },
                React.createElement("div", { className: "property-panel-header" },
                    React.createElement("b", null, "Spell checker settings")),
                React.createElement("div", { className: "content-wrapper" },
                    React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { id: "languageDropdown", dataSource: languageData, fields: { text: 'text', value: 'value' }, value: languageData[0].value, placeholder: "Select language", select: onLanguageSelect, ref: languageRef })),
                React.createElement("br", null),
                React.createElement("div", { className: "content-wrapper" },
                    React.createElement(ej2_react_buttons_1.CheckBoxComponent, { id: "checkbox1", label: "Enable Spelling", ref: enableSpellRef, change: onEnableSpellChange })),
                React.createElement("br", null),
                React.createElement("div", { className: "content-wrapper" },
                    React.createElement(ej2_react_buttons_1.CheckBoxComponent, { id: "checkbox2", label: "Show Underline", checked: true, ref: removeUnderlineRef, change: onRemoveUnderlineChange })),
                React.createElement("br", null),
                React.createElement("div", { className: "content-wrapper" },
                    React.createElement(ej2_react_buttons_1.CheckBoxComponent, { id: "checkbox3", label: "Show Suggestions", checked: true, ref: suggestionRef, change: onSuggestionChange })),
                React.createElement("br", null))),
        React.createElement("div", { id: "action-description" },
            React.createElement("p", null, "This example demonstrates the built-in spell checking functionality in the Document Editor. You can enable or disable spell checking, configure underline display and suggestion visibility.")),
        React.createElement("div", { id: "description" },
            React.createElement("p", null, "This example showcases the comprehensive spell\u2011checking capabilities of the Document Editor, including:"),
            React.createElement("p", null,
                React.createElement("strong", null, "Key Features")),
            React.createElement("ul", null,
                React.createElement("li", null, "Real-time error detection to identify misspelled words as you type."),
                React.createElement("li", null, "A toggle option to enable or disable spell checking."),
                React.createElement("li", null, "The ability to show or hide wavy underlines for misspelled words."),
                React.createElement("li", null, "Options to display or hide spelling suggestions for corrections.")),
            React.createElement("p", null,
                React.createElement("strong", null, "Documentation Links")),
            React.createElement("ul", null,
                React.createElement("li", null,
                    React.createElement("p", { style: { "display": "block" } },
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/word/word-processor/react/spell-check", rel: "noopener noreferrer" }, "Spell Check in React DOCX Editor"))),
                React.createElement("li", null,
                    React.createElement("p", { style: { "display": "block" } },
                        React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/document-editor/index-default", rel: "noopener noreferrer" }, "API Reference")))),
            React.createElement("p", { style: { "display": "block" } },
                "Looking for the full React DOCX Editor overview, features, pricing, and documentation? Visit the ",
                " ",
                React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/docx-editor-sdk/react-docx-editor", rel: "noopener noreferrer" }, "React DOCX Editor"),
                " page."))));
};
exports.default = SpellCheck;
