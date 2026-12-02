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
exports.Export = void 0;
var React = require("react");
var ej2_popups_1 = require("@syncfusion/ej2-popups");
var sample_base_1 = require("../common/sample-base");
var ej2_react_documenteditor_1 = require("@syncfusion/ej2-react-documenteditor");
var title_bar_1 = require("./title-bar");
require("./default.component.css");
var ej2_react_splitbuttons_1 = require("@syncfusion/ej2-react-splitbuttons");
var ej2_react_lists_1 = require("@syncfusion/ej2-react-lists");
var data_1 = require("./data");
ej2_react_documenteditor_1.DocumentEditorContainerComponent.Inject(ej2_react_documenteditor_1.Toolbar, ej2_react_documenteditor_1.Ribbon);
// tslint:disable:max-line-length
var Export = /** @class */ (function (_super) {
    __extends(Export, _super);
    function Export() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.hostUrl = 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/';
        _this.handleExportSelection = function (args) {
            var element = document.getElementById('container');
            var value = args.data.id;
            switch (value) {
                case 'docx':
                    _this.container.documentEditor.save("Sample", 'Docx');
                    break;
                case 'sfdt':
                    _this.container.documentEditor.save("Sample", 'Sfdt');
                    break;
                case 'text':
                    _this.container.documentEditor.save("Sample", 'Txt');
                    break;
                case 'dotx':
                    _this.container.documentEditor.save("Sample", 'Dotx');
                    break;
                case 'pdf':
                    _this.formatSaveToolbar('Pdf', element);
                    break;
                case 'html':
                    _this.formatSaveToolbar('Html', element);
                    break;
                case 'odt':
                    _this.formatSaveToolbar('Odt', element);
                    break;
                case 'md':
                    _this.formatSaveToolbar('Md', element);
                    break;
                case 'rtf':
                    _this.formatSaveToolbar('Rtf', element);
                    break;
                case 'wordml':
                    _this.formatSaveToolbar('Xml', element);
                    break;
            }
            args.item.classList.remove('e-active');
        };
        _this.formatSaveToolbar = function (type, element) {
            (0, ej2_popups_1.createSpinner)({ target: element });
            (0, ej2_popups_1.showSpinner)(element);
            var format = type;
            var url = _this.container.documentEditor.serviceUrl + 'Export';
            var fileName = _this.container.documentEditor.documentName;
            var http = new XMLHttpRequest();
            http.open('POST', url);
            http.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
            http.responseType = 'blob';
            var sfdt = {
                Content: _this.container.documentEditor.serialize(),
                Filename: fileName,
                Format: '.' + format,
            };
            http.onload = function () {
                if (http.status === 200) {
                    var responseData = http.response;
                    var blobUrl = URL.createObjectURL(responseData);
                    var downloadLink = document.createElement('a');
                    downloadLink.href = blobUrl;
                    downloadLink.download = fileName + '.' + format.toLowerCase();
                    document.body.appendChild(downloadLink);
                    (0, ej2_popups_1.hideSpinner)(element);
                    downloadLink.click();
                    document.body.removeChild(downloadLink);
                    URL.revokeObjectURL(blobUrl);
                }
                else {
                    console.error('Request failed with status:', http.status);
                    (0, ej2_popups_1.hideSpinner)(element);
                }
            };
            http.send(JSON.stringify(sfdt));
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
        _this.onLoadDefault = function () {
            // tslint:disable
            _this.container.documentEditor.open(JSON.stringify(data_1.defaultDocument));
            _this.container.documentEditor.documentName = 'Getting Started';
            _this.titleBar.updateDocumentTitle();
            _this.container.documentEditor.documentEditorSettings.showRuler = true;
            // Initialize export dropdown
            _this.initializeExportDropdown();
            _this.container.documentChange = function () {
                _this.titleBar.updateDocumentTitle();
                _this.container.documentEditor.focusIn();
            };
            // tslint:enable
        };
        _this.initializeExportDropdown = function () {
            // tslint:disable
            var dataSource = [
                { class: 'data', text: 'Word Document (*.docx)', id: 'docx', category: 'Client side exporting' },
                { class: 'data', text: 'Syncfusion Document Text (*.sfdt)', id: 'sfdt', category: 'Client side exporting' },
                { class: 'data', text: 'Plain Text (*.txt)', id: 'text', category: 'Client side exporting' },
                { class: 'data', text: 'Word Template (*.dotx)', id: 'dotx', category: 'Client side exporting' },
                { class: 'data', text: 'PDF (*.pdf)', id: 'pdf', category: 'Server side exporting' },
                { class: 'data', text: 'HyperText Markup Language (*.html)', id: 'html', category: 'Server side exporting' },
                { class: 'data', text: 'OpenDocument Text (*.odt)', id: 'odt', category: 'Server side exporting' },
                { class: 'data', text: 'Markdown (*.md)', id: 'md', category: 'Server side exporting' },
                { class: 'data', text: 'Rich Text Format (*.rtf)', id: 'rtf', category: 'Server side exporting' },
                { class: 'data', text: 'Word XML Document (*.xml)', id: 'wordml', category: 'Server side exporting' },
            ];
            // Use unique IDs for toolbar mode to avoid conflicts when switching modes
            var ddbOption = { target: '#listview-toolbar', cssClass: 'e-caret-hide' };
            var drpDownBtn = new ej2_react_splitbuttons_1.DropDownButton(ddbOption);
            var listviewInstance = new ej2_react_lists_1.ListView({
                dataSource: dataSource,
                fields: { text: 'text', groupBy: 'category' },
                select: function (args) {
                    // Use the same fileMenuItemClick handler logic for toolbar export
                    var value = args.data.id;
                    if (value.startsWith('docx') || value.startsWith('sfdt') || value.startsWith('text') || value.startsWith('dotx')) {
                        // Client-side export
                        var formatMap = { 'docx': 'Docx', 'sfdt': 'Sfdt', 'text': 'Txt', 'dotx': 'Dotx' };
                        _this.container.documentEditor.save('Sample', formatMap[value]);
                    }
                    else {
                        // Server-side export - route through fileMenuItemClick logic
                        _this.fileMenuItemClick({ item: { id: value } });
                    }
                    args.item.classList.remove('e-active');
                },
            });
            drpDownBtn.appendTo('#dropdownbtn-toolbar');
            listviewInstance.appendTo('#listview-toolbar');
            // tslint:enable
        };
        return _this;
    }
    Export.prototype.rendereComplete = function () {
        this.container.documentEditor.pageOutline = '#E0E0E0';
        this.container.documentEditor.acceptTab = true;
        this.container.documentEditor.resize();
        this.titleBar = new title_bar_1.TitleBar(document.getElementById('documenteditor_titlebar'), this.container.documentEditor, true);
        this.onLoadDefault();
    };
    Export.prototype.render = function () {
        var _this = this;
        return (React.createElement("div", { className: 'control-pane' },
            React.createElement("div", { className: 'control-section' },
                React.createElement("div", { id: 'documenteditor_titlebar', className: "e-de-ctn-title" }),
                React.createElement("div", { id: "documenteditor_container_body", style: { "display": "block", "height": "calc(100vh - 230px)" } },
                    React.createElement(ej2_react_documenteditor_1.DocumentEditorContainerComponent, { id: "container", ref: function (scope) { _this.container = scope; }, style: { 'display': 'block' }, height: '100%', serviceUrl: this.hostUrl, enableToolbar: true, toolbarMode: 'Ribbon', fileMenuItems: ['New', 'Open', {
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
                            }, 'Print'], fileMenuItemClick: this.fileMenuItemClick, locale: 'en-US' }))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This example illustrates how to efficiently export a document to various formats using the DocumentEditor. You can seamlessly convert your content into formats such as PDF, RTF, HTML, ODT, WordML, Plain Text, Word Template, and Markdown.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "In this example, React DOCX Editor provides exporting of the document as follows"),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("p", { style: { "display": "block" } }, "Client-side exporting"),
                React.createElement("ul", null,
                    React.createElement("li", null, "Syncfusion Document Text (*.sfdt)"),
                    React.createElement("li", null, "Word Document (*.docx)"),
                    React.createElement("li", null, "Word Template (*.dotx)"),
                    React.createElement("li", null, "Plain Text (*.txt)")),
                React.createElement("p", { style: { "display": "block" } }, "Server-side exporting"),
                React.createElement("ul", null,
                    React.createElement("li", null, "PDF (*.pdf)"),
                    React.createElement("li", null, "HyperText Markup Language (*.html)"),
                    React.createElement("li", null, "Rich Text Format (*.rtf)"),
                    React.createElement("li", null, "Markdown (*.md)"),
                    React.createElement("li", null, "OpenDocument Text (*.odt)")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("p", { style: { "display": "block" } },
                            React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/word/word-processor/react/getting-started", rel: "noopener noreferrer" }, "Getting Started"))),
                    React.createElement("li", null,
                        React.createElement("p", { style: { "display": "block" } },
                            React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/document-editor/index-default", rel: "noopener noreferrer" }, "API Reference")))),
                React.createElement("p", { style: { "display": "block" } },
                    "Looking for the full React DOCX Editor overview, features, pricing, and documentation? Visit the ",
                    " ",
                    React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/docx-editor-sdk/react-docx-editor", rel: "noopener noreferrer" }, "React DOCX Editor"),
                    " page."))));
    };
    return Export;
}(sample_base_1.SampleBase));
exports.Export = Export;
