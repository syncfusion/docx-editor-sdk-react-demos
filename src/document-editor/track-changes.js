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
exports.TrackChanges = void 0;
var React = require("react");
var sample_base_1 = require("../common/sample-base");
var ej2_popups_1 = require("@syncfusion/ej2-popups");
var ej2_react_documenteditor_1 = require("@syncfusion/ej2-react-documenteditor");
var ej2_react_dropdowns_1 = require("@syncfusion/ej2-react-dropdowns");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var title_bar_1 = require("./title-bar");
require("./default.component.css");
var data_1 = require("./data");
ej2_react_documenteditor_1.DocumentEditorContainerComponent.Inject(ej2_react_documenteditor_1.Toolbar, ej2_react_documenteditor_1.Ribbon);
var TrackChanges = /** @class */ (function (_super) {
    __extends(TrackChanges, _super);
    function TrackChanges(props) {
        var _this = _super.call(this, props) || this;
        _this.hostUrl = 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/';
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
        // Track Changes revision color dropdown data
        _this.revisionColorData = [
            { Text: 'By author', Value: 'byAuthor' },
            { Text: 'Blue', Value: '#0000FF' },
            { Text: 'Red', Value: '#FF0000' },
            { Text: 'Pink', Value: '#FFC0CB' },
            { Text: 'Yellow', Value: '#FFFF00' }
        ];
        _this.fields = { text: 'Text', value: 'Value' };
        _this.onColorChange = function () {
            _this.setState({ isApplyDisabled: false });
            if (_this.applyBtnRef) {
                _this.applyBtnRef.disabled = false;
            }
        };
        _this.onApply = function () {
            if (_this.container != null) {
                _this.container.documentEditorSettings.revisionSettings = {
                    insertRevisionColor: (_this.insertionDrop && _this.insertionDrop.value),
                    deleteRevisionColor: (_this.deletionDrop && _this.deletionDrop.value),
                    insertedRowColor: (_this.insertedRowsDrop && _this.insertedRowsDrop.value),
                    deletedRowColor: (_this.deletedRowsDrop && _this.deletedRowsDrop.value)
                };
            }
        };
        _this.onLoadDefault = function () {
            _this.container.documentEditor.open(JSON.stringify(data_1.trackchanges));
            _this.container.documentEditor.documentName = 'Track Changes';
            _this.titleBar.updateDocumentTitle();
            _this.container.documentEditor.documentEditorSettings.showRuler = true;
            _this.container.documentEditor.showRestrictEditingPane(false);
            _this.container.documentChange = function () {
                _this.titleBar.updateDocumentTitle();
                _this.container.documentEditor.focusIn();
            };
        };
        // initialize state
        _this.state = {
            isApplyDisabled: true
        };
        return _this;
    }
    TrackChanges.prototype.rendereComplete = function () {
        this.container.documentEditor.pageOutline = '#E0E0E0';
        this.container.documentEditor.acceptTab = true;
        this.container.documentEditor.resize();
        this.titleBar = new title_bar_1.TitleBar(document.getElementById('documenteditor_titlebar'), this.container.documentEditor, true);
        this.onLoadDefault();
        this.titleBar.showButtons(false);
    };
    TrackChanges.prototype.render = function () {
        var _this = this;
        return (React.createElement("div", { className: 'control-pane' },
            React.createElement("div", { className: 'row' },
                React.createElement("div", { className: "col-lg-10 control-section" },
                    React.createElement("div", { id: 'documenteditor_titlebar', className: "e-de-ctn-title" }),
                    React.createElement("div", { id: "documenteditor_container_body", style: { "display": "block", "height": "calc(100vh - 230px)" } },
                        React.createElement(ej2_react_documenteditor_1.DocumentEditorContainerComponent, { id: "container", ref: function (scope) { _this.container = scope; }, style: { 'display': 'block' }, height: '100%', toolbarMode: 'Ribbon', serviceUrl: this.hostUrl, enableToolbar: true, locale: 'en-US', showPropertiesPane: false, enableTrackChanges: true, userColor: '#b70f34', currentUser: 'Nancy Davolio', fileMenuItems: ['New', 'Open', {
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
                React.createElement("div", { className: "col-lg-2 property-section" },
                    React.createElement("div", { style: { paddingTop: '20px' } },
                        React.createElement("b", null, "Revision Color Settings")),
                    React.createElement("div", { style: { marginTop: '15px' } },
                        React.createElement("div", { style: { paddingTop: '10px' } },
                            React.createElement("label", { style: { display: 'block', marginBottom: '5px', fontWeight: 500 } }, "Insertion:"),
                            React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { id: "insertion-color", ref: function (scope) { _this.insertionDrop = scope; }, dataSource: this.revisionColorData, fields: this.fields, value: "byAuthor", placeholder: "Insertion", floatLabelType: "Never", width: "100%", change: this.onColorChange.bind(this) })),
                        React.createElement("div", { style: { paddingTop: '10px' } },
                            React.createElement("label", { style: { display: 'block', marginBottom: '5px', fontWeight: 500 } }, "Deletion:"),
                            React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { id: "deletion-color", ref: function (scope) { _this.deletionDrop = scope; }, dataSource: this.revisionColorData, fields: this.fields, value: "byAuthor", placeholder: "Deletion", floatLabelType: "Never", width: "100%", change: this.onColorChange.bind(this) })),
                        React.createElement("div", { style: { paddingTop: '10px' } },
                            React.createElement("label", { style: { display: 'block', marginBottom: '5px', fontWeight: 500 } }, "Inserted Rows:"),
                            React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { id: "inserted-rows-color", ref: function (scope) { _this.insertedRowsDrop = scope; }, dataSource: this.revisionColorData, fields: this.fields, value: "byAuthor", placeholder: "Inserted Rows", floatLabelType: "Never", width: "100%", change: this.onColorChange.bind(this) })),
                        React.createElement("div", { style: { paddingTop: '10px' } },
                            React.createElement("label", { style: { display: 'block', marginBottom: '5px', fontWeight: 500 } }, "Deleted Rows:"),
                            React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { id: "deleted-rows-color", ref: function (scope) { _this.deletedRowsDrop = scope; }, dataSource: this.revisionColorData, fields: this.fields, value: "byAuthor", placeholder: "Deleted Rows", floatLabelType: "Never", width: "100%", change: this.onColorChange.bind(this) }))),
                    React.createElement("div", { style: { paddingTop: '15px', marginBottom: '10px' } },
                        React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "apply-btn", ref: function (scope) { _this.applyBtnRef = scope; }, cssClass: "e-primary", disabled: this.state.isApplyDisabled, onClick: this.onApply.bind(this) }, "Apply")))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This example demonstrates the track changes in DocumentEditor to view, make and accept or reject the changes. To unprotect the document, use password '123'.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "In this example, you can find track changes feature in the document editor."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null, "Accept changes"),
                    React.createElement("li", null, "Reject changes"),
                    React.createElement("li", null, "Accept all"),
                    React.createElement("li", null, "Reject all"),
                    React.createElement("li", null, "Configure custom colors for revision authors"),
                    React.createElement("li", null, "Configure colors for insertion, deletion, and table row revisions")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("p", { style: { "display": "block" } },
                            React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/word/word-processor/react/track-changes", rel: "noopener noreferrer" }, "Track Changes in React DOCX Editor"))),
                    React.createElement("li", null,
                        React.createElement("p", { style: { "display": "block" } },
                            React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/document-editor/index-default", rel: "noopener noreferrer" }, "API Reference")))),
                React.createElement("p", { style: { "display": "block" } },
                    "Looking for the full React DOCX Editor overview, features, pricing, and documentation? Visit the ",
                    " ",
                    React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/docx-editor-sdk/react-docx-editor", rel: "noopener noreferrer" }, "React DOCX Editor"),
                    " page."))));
    };
    return TrackChanges;
}(sample_base_1.SampleBase));
exports.TrackChanges = TrackChanges;
