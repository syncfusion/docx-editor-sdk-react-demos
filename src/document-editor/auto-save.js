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
exports.DocumentEditorAutoSave = void 0;
var React = require("react");
var sample_base_1 = require("../common/sample-base");
var ej2_react_documenteditor_1 = require("@syncfusion/ej2-react-documenteditor");
var title_bar_1 = require("./title-bar");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
require("./default.component.css");
var data_1 = require("./data");
var ej2_popups_1 = require("@syncfusion/ej2-popups");
ej2_react_documenteditor_1.DocumentEditorContainerComponent.Inject(ej2_react_documenteditor_1.Toolbar, ej2_react_documenteditor_1.Ribbon);
// tslint:disable:max-line-length
var DocumentEditorAutoSave = /** @class */ (function (_super) {
    __extends(DocumentEditorAutoSave, _super);
    function DocumentEditorAutoSave() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.hostUrl = 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/';
        _this.contentChanged = false;
        _this.onLoadDefault = function () {
            _this.container.documentEditor.open(JSON.stringify(data_1.defaultDocument));
            _this.container.documentEditor.documentName = 'Auto Save';
            _this.titleBar.updateDocumentTitle();
            _this.container.documentEditor.documentEditorSettings.showRuler = true;
            _this.container.documentChange = function () {
                _this.titleBar.updateDocumentTitle();
                _this.container.documentEditor.focusIn();
            };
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
    DocumentEditorAutoSave.prototype.rendereComplete = function () {
        var _this = this;
        this.container.documentEditor.pageOutline = '#E0E0E0';
        this.container.documentEditor.acceptTab = true;
        this.container.documentEditor.resize();
        this.titleBar = new title_bar_1.TitleBar(document.getElementById('documenteditor_titlebar'), this.container.documentEditor, true);
        this.onLoadDefault();
        setInterval(function () {
            if (_this.contentChanged) {
                //You can save the document as below
                _this.container.documentEditor.saveAsBlob('Docx').then(function (blob) {
                    var exportedDocumment = blob;
                    //Now, save the document where ever you want.
                    /* tslint:disable */
                    var span = document.createElement('span');
                    var date = new Date();
                    var time = date.getHours() + ':' + date.getMinutes() + ':' + date.getSeconds();
                    span.innerHTML = 'Auto saved at <b>' + time + '</b><hr>';
                    var log = document.getElementById('AutosaveLog');
                    log.insertBefore(span, log.firstChild);
                });
                _this.contentChanged = false;
            }
        }, 15000);
        this.container.contentChange = function () {
            _this.contentChanged = true;
        };
    };
    DocumentEditorAutoSave.prototype.clearLog = function () {
        document.getElementById('AutosaveLog').innerHTML = '';
    };
    DocumentEditorAutoSave.prototype.render = function () {
        var _this = this;
        return (React.createElement("div", { className: 'control-pane' },
            React.createElement("div", { className: "col-lg-9 control-section" },
                React.createElement("div", { id: 'documenteditor_titlebar', className: "e-de-ctn-title" }),
                React.createElement("div", { id: "documenteditor_container_body", style: { "display": "block", "height": "calc(100vh - 230px)" } },
                    React.createElement(ej2_react_documenteditor_1.DocumentEditorContainerComponent, { id: "container", ref: function (scope) { _this.container = scope; }, style: { 'display': 'block' }, serviceUrl: this.hostUrl, enableToolbar: true, height: '100%', toolbarMode: 'Ribbon', locale: 'en-US', fileMenuItems: ['New', 'Open', {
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
                            }, 'Print'], fileMenuItemClick: this.fileMenuItemClick }))),
            React.createElement("div", { className: "col-lg-3 property-section" },
                React.createElement("div", { className: "property-panel-header" }, "Auto save log"),
                React.createElement("table", { id: "property", title: "Auto save log" },
                    React.createElement("tbody", null,
                        React.createElement("tr", null,
                            React.createElement("td", null,
                                React.createElement("div", { className: "eventarea", style: { 'height': '150px', 'overflow': 'auto' } },
                                    React.createElement("span", { className: "AutosaveLog", id: "AutosaveLog", style: { 'wordBreak': 'normal' } })))),
                        React.createElement("tr", null,
                            React.createElement("td", null,
                                React.createElement("div", { className: "evtbtn", style: { 'paddingBottom': '10px', 'paddingLeft': '50px' } },
                                    React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "clear", onClick: this.clearLog.bind(this) }, "Clear"))))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This example demonstrates how to enable auto save functionality in document editor.")),
            React.createElement("div", { id: "description" },
                React.createElement("div", null,
                    React.createElement("p", null, "In this example, you can automically save the edited content in regular interval of time."),
                    React.createElement("p", null,
                        React.createElement("strong", null, "Key Features")),
                    React.createElement("p", null, " Auto Save Log - It helps reduce the risk of data loss by saving an open document automatically at customized intervals."),
                    React.createElement("p", null,
                        React.createElement("strong", null, "Documentation Links")),
                    React.createElement("ul", null,
                        React.createElement("li", null,
                            React.createElement("p", { style: { "display": "block" } },
                                React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/word/word-processor/react/export/", rel: "noopener noreferrer" }, "Auto Save in React DOCX Editor"))),
                        React.createElement("li", null,
                            React.createElement("p", { style: { "display": "block" } },
                                React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/document-editor/index-default", rel: "noopener noreferrer" }, "API Reference")))),
                    React.createElement("p", { style: { "display": "block" } },
                        "Looking for the full React DOCX Editor overview, features, pricing, and documentation? Visit the ",
                        " ",
                        React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/docx-editor-sdk/react-docx-editor", rel: "noopener noreferrer" }, "React DOCX Editor"),
                        " page.")))));
    };
    return DocumentEditorAutoSave;
}(sample_base_1.SampleBase));
exports.DocumentEditorAutoSave = DocumentEditorAutoSave;
