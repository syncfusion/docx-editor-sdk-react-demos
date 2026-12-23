"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
var ej2_react_documenteditor_1 = require("@syncfusion/ej2-react-documenteditor");
require("./default.component.css");
var ej2_react_dropdowns_1 = require("@syncfusion/ej2-react-dropdowns");
var ej2_popups_1 = require("@syncfusion/ej2-popups");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var title_bar_1 = require("./title-bar");
var data_1 = require("./data");
var hostUrl = 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/';
var languageData = [
    { text: 'English', value: 1033 },
    { text: 'Spanish', value: 1034 },
];
var SpellCheck = /** @class */ (function (_super) {
    __extends(SpellCheck, _super);
    function SpellCheck() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.container = null;
        _this.languageRef = React.createRef();
        _this.removeUnderlineRef = React.createRef();
        _this.suggestionRef = React.createRef();
        _this.enableSpellRef = React.createRef();
        _this.onCreated = function () {
            var container = _this.container;
            if (!container)
                return;
            var spellChecker = container.documentEditor.spellChecker;
            var languageID = 1033;
            spellChecker.languageID = languageID;
            spellChecker.removeUnderline = false;
            spellChecker.allowSpellCheckAndSuggestion = true;
            container.documentEditor.open(JSON.stringify(data_1.englishSfdt));
            _this.container.documentEditor.documentName = 'Spell Checking';
            _this.titleBar.updateDocumentTitle();
            _this.container.documentChange = function () {
                _this.titleBar.updateDocumentTitle();
                _this.container.documentEditor.documentEditorSettings.showRuler = true;
                _this.container.documentEditor.focusIn();
            };
            if (_this.enableSpellRef.current) {
                var enabled = spellChecker.enableSpellCheck;
                _this.enableSpellRef.current.checked = enabled;
                if (_this.suggestionRef.current)
                    _this.suggestionRef.current.disabled = !enabled;
                if (_this.removeUnderlineRef.current)
                    _this.removeUnderlineRef.current.disabled = !enabled;
            }
        };
        _this.onSelectionChange = function () {
            var container = _this.container;
            if (container.documentEditor.spellChecker.enableSpellCheck !== _this.enableSpellRef.current.checked) {
                _this.enableSpellRef.current.checked = container.documentEditor.spellChecker.enableSpellCheck;
                _this.suggestionRef.current.disabled =
                    _this.removeUnderlineRef.current.disabled =
                        !_this.enableSpellRef.current.checked;
            }
            if (container.documentEditor.spellChecker.removeUnderline === _this.removeUnderlineRef.current.checked) {
                _this.removeUnderlineRef.current.checked = !container.documentEditor.spellChecker.removeUnderline;
            }
        };
        _this.onLanguageSelect = function (e) {
            var container = _this.container;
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
        _this.onRemoveUnderlineChange = function (e) {
            var container = _this.container;
            container.documentEditor.spellChecker.removeUnderline = !e.checked;
        };
        _this.onSuggestionChange = function (e) {
            var container = _this.container;
            container.documentEditor.spellChecker.allowSpellCheckAndSuggestion = e.checked;
        };
        _this.onEnableSpellChange = function (e) {
            var container = _this.container;
            container.documentEditor.spellChecker.enableSpellCheck = e.checked;
            if (_this.suggestionRef.current)
                _this.suggestionRef.current.disabled = !e.checked;
            if (_this.removeUnderlineRef.current)
                _this.removeUnderlineRef.current.disabled = !e.checked;
        };
        _this.fileMenuItemClick = function (args) {
            if (args.item.id) {
                var value = args.item.id;
                var sampleName = _this.container.documentEditor.documentName === '' ? 'sample' : _this.container.documentEditor.documentName;
                switch (value) {
                    case 'docx':
                        _this.container.documentEditor.save(sampleName, 'Docx');
                        break;
                    case 'sfdt':
                        _this.container.documentEditor.save(sampleName, 'Sfdt');
                        break;
                    case 'text':
                        _this.container.documentEditor.save(sampleName, 'Txt');
                        break;
                    case 'dotx':
                        _this.container.documentEditor.save(sampleName, 'Dotx');
                        break;
                    case 'pdf':
                        _this.formatSave('Pdf');
                        break;
                    case 'html':
                        _this.formatSave('Html');
                        break;
                    case 'odt':
                        _this.formatSave('Odt');
                        break;
                    case 'md':
                        _this.formatSave('Md');
                        break;
                    case 'rtf':
                        _this.formatSave('Rtf');
                        break;
                    case 'wordml':
                        _this.formatSave('Xml');
                        break;
                }
            }
        };
        _this.formatSave = function (type) {
            (0, ej2_popups_1.createSpinner)({
                target: document.getElementById('container')
            });
            (0, ej2_popups_1.showSpinner)(document.getElementById('container'));
            var format = type;
            var url = _this.container.documentEditor.serviceUrl + 'Export';
            var http = new XMLHttpRequest();
            http.open('POST', url);
            http.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
            http.responseType = 'blob';
            var sfdt = {
                Content: _this.container.documentEditor.serialize(),
                Filename: _this.container.documentEditor.documentName,
                Format: '.' + format,
            };
            http.onload = function () {
                if (http.status === 200) {
                    var responseData = http.response;
                    var blobUrl = URL.createObjectURL(responseData);
                    var downloadLink = document.createElement('a');
                    downloadLink.href = blobUrl;
                    downloadLink.download = _this.container.documentEditor.documentName + '.' + format.toLowerCase();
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
        return _this;
    }
    SpellCheck.prototype.rendereComplete = function () {
        this.container.documentEditor.pageOutline = '#E0E0E0';
        this.container.documentEditor.acceptTab = true;
        this.container.documentEditor.resize();
        this.titleBar = new title_bar_1.TitleBar(document.getElementById('documenteditor_titlebar'), this.container.documentEditor, true);
        this.titleBar.showButtons(false);
    };
    SpellCheck.prototype.render = function () {
        var _this = this;
        return (React.createElement("div", { className: 'control-pane' },
            React.createElement("div", { className: 'row' },
                React.createElement("div", { className: "col-lg-10 control-section", id: "target" },
                    React.createElement("div", { id: "documenteditor_titlebar", className: "e-de-ctn-title" }),
                    React.createElement("div", { id: "container", style: { "display": "block", "height": "calc(100vh - 230px)" } },
                        React.createElement(ej2_react_documenteditor_1.DocumentEditorContainerComponent, { id: "container", ref: function (scope) {
                                _this.container = scope;
                            }, serviceUrl: hostUrl, enableSpellCheck: true, enableToolbar: true, toolbarMode: 'Ribbon', height: '100%', created: this.onCreated, selectionChange: this.onSelectionChange, fileMenuItems: ['New', 'Open', {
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
                                }, 'Print'], fileMenuItemClick: this.fileMenuItemClick },
                            React.createElement(ej2_react_documenteditor_1.Inject, { services: [ej2_react_documenteditor_1.Toolbar, ej2_react_documenteditor_1.Ribbon] })))),
                React.createElement("div", { className: "col-lg-2 property-section" },
                    React.createElement("div", { className: "property-panel-header" },
                        React.createElement("b", null, "Spell checker settings")),
                    React.createElement("div", { className: "content-wrapper" },
                        React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { id: "languageDropdown", dataSource: languageData, fields: { text: 'text', value: 'value' }, value: languageData[0].value, placeholder: "Select language", select: this.onLanguageSelect, ref: this.languageRef })),
                    React.createElement("br", null),
                    React.createElement("div", { className: "content-wrapper" },
                        React.createElement(ej2_react_buttons_1.CheckBoxComponent, { id: "checkbox1", label: "Enable Spelling", ref: this.enableSpellRef, change: this.onEnableSpellChange })),
                    React.createElement("br", null),
                    React.createElement("div", { className: "content-wrapper" },
                        React.createElement(ej2_react_buttons_1.CheckBoxComponent, { id: "checkbox2", label: "Show Underline", checked: true, ref: this.removeUnderlineRef, change: this.onRemoveUnderlineChange })),
                    React.createElement("br", null),
                    React.createElement("div", { className: "content-wrapper" },
                        React.createElement(ej2_react_buttons_1.CheckBoxComponent, { id: "checkbox3", label: "Show Suggestions", checked: true, ref: this.suggestionRef, change: this.onSuggestionChange })),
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
    return SpellCheck;
}(React.Component));
exports.default = SpellCheck;
