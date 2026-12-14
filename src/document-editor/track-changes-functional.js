"use strict";
var _this = this;
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
var react_1 = require("react");
var sample_base_1 = require("../common/sample-base");
var ej2_react_documenteditor_1 = require("@syncfusion/ej2-react-documenteditor");
var ej2_react_dropdowns_1 = require("@syncfusion/ej2-react-dropdowns");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var title_bar_1 = require("./title-bar");
require("./default.component.css");
var data_1 = require("./data");
var ej2_popups_1 = require("@syncfusion/ej2-popups");
ej2_react_documenteditor_1.DocumentEditorContainerComponent.Inject(ej2_react_documenteditor_1.Toolbar, ej2_react_documenteditor_1.Ribbon);
// tslint:disable:max-line-length
var TrackChanges = function () {
    (0, react_1.useEffect)(function () {
        (0, sample_base_1.updateSampleSection)();
        rendereComplete();
    }, []);
    var hostUrl = "https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/";
    var container = (0, react_1.useRef)(null);
    var titleBar;
    var onLoadDefault = function () {
        container.current.documentEditor.open(JSON.stringify(data_1.trackchanges));
        container.current.documentEditor.documentName = "Track Changes";
        container.current.documentEditorSettings.showRuler = true;
        container.current.documentEditor.showRestrictEditingPane(false);
        titleBar.updateDocumentTitle();
        container.current.documentChange = function () {
            titleBar.updateDocumentTitle();
            container.current.documentEditor.focusIn();
        };
    };
    var rendereComplete = function () {
        container.current.documentEditor.pageOutline = "#E0E0E0";
        container.current.documentEditor.acceptTab = true;
        container.current.documentEditor.resize();
        titleBar = new title_bar_1.TitleBar(document.getElementById("documenteditor_titlebar"), container.current.documentEditor, true);
        onLoadDefault();
        titleBar.showButtons(false);
    };
    var fileMenuItemClick = function (args) {
        if (args.item.id) {
            var value = args.item.id;
            var sampleName = container.current.documentEditor.documentName === '' ? 'sample' : container.current.documentEditor.documentName;
            switch (value) {
                case 'docx':
                    container.current.documentEditor.save(sampleName, 'Docx');
                    break;
                case 'sfdt':
                    container.current.documentEditor.save(sampleName, 'Sfdt');
                    break;
                case 'text':
                    container.current.documentEditor.save(sampleName, 'Txt');
                    break;
                case 'dotx':
                    container.current.documentEditor.save(sampleName, 'Dotx');
                    break;
                case 'pdf':
                    formatSaveLocal('Pdf');
                    break;
                case 'html':
                    formatSaveLocal('Html');
                    break;
                case 'odt':
                    formatSaveLocal('Odt');
                    break;
                case 'md':
                    formatSaveLocal('Md');
                    break;
                case 'rtf':
                    formatSaveLocal('Rtf');
                    break;
                case 'wordml':
                    formatSaveLocal('Xml');
                    break;
            }
        }
    };
    var formatSaveLocal = function (type) {
        (0, ej2_popups_1.createSpinner)({
            target: document.getElementById('container')
        });
        (0, ej2_popups_1.showSpinner)(document.getElementById('container'));
        var format = type;
        var url = container.current.documentEditor.serviceUrl + 'Export';
        var http = new XMLHttpRequest();
        http.open('POST', url);
        http.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
        http.responseType = 'blob';
        var sfdt = {
            Content: container.current.documentEditor.serialize(),
            Filename: container.current.documentEditor.documentName,
            Format: '.' + format,
        };
        http.onload = function () {
            if (http.status === 200) {
                var responseData = http.response;
                var blobUrl = URL.createObjectURL(responseData);
                var downloadLink = document.createElement('a');
                downloadLink.href = blobUrl;
                downloadLink.download = container.current.documentEditor.documentName + '.' + format.toLowerCase();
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
    var revisionColorData = [
        { Text: 'By author', Value: 'byAuthor' },
        { Text: 'Blue', Value: '#0000FF' },
        { Text: 'Red', Value: '#FF0000' },
        { Text: 'Pink', Value: '#FFC0CB' },
        { Text: 'Yellow', Value: '#FFFF00' }
    ];
    var insertionDrop = (0, react_1.useRef)(null);
    var deletionDrop = (0, react_1.useRef)(null);
    var insertedRowsDrop = (0, react_1.useRef)(null);
    var deletedRowsDrop = (0, react_1.useRef)(null);
    var applyBtnRef = (0, react_1.useRef)(null);
    var _a = (0, react_1.useState)(true), isApplyDisabled = _a[0], setIsApplyDisabled = _a[1];
    var fields = { text: 'Text', value: 'Value' };
    var onColorChange = function () {
        setIsApplyDisabled(false);
        if (applyBtnRef.current) {
            applyBtnRef.current.disabled = false;
        }
    };
    var onApply = function () {
        var _a, _b, _c, _d;
        if (container.current)
            container.current.documentEditorSettings.revisionSettings = {
                insertRevisionColor: (_a = insertionDrop.current) === null || _a === void 0 ? void 0 : _a.value,
                deleteRevisionColor: (_b = deletionDrop.current) === null || _b === void 0 ? void 0 : _b.value,
                insertedRowColor: (_c = insertedRowsDrop.current) === null || _c === void 0 ? void 0 : _c.value,
                deletedRowColor: (_d = deletedRowsDrop.current) === null || _d === void 0 ? void 0 : _d.value
            };
    };
    return (React.createElement("div", { className: "control-pane" },
        React.createElement("div", { className: 'row' },
            React.createElement("div", { className: "col-lg-10 control-section" },
                React.createElement("div", { id: "documenteditor_titlebar", className: "e-de-ctn-title" }),
                React.createElement("div", { id: "documenteditor_container_body", style: { "display": "block", "height": "calc(100vh - 230px)" } },
                    React.createElement(ej2_react_documenteditor_1.DocumentEditorContainerComponent, { id: "container", ref: container, style: { display: "block" }, height: "100%", toolbarMode: "Ribbon", serviceUrl: hostUrl, enableToolbar: true, locale: "en-US", fileMenuItems: ['New', 'Open', {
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
                            }, 'Print'], fileMenuItemClick: fileMenuItemClick, showPropertiesPane: false, enableTrackChanges: true, userColor: "#b70f34", currentUser: "Nancy Davolio" }))),
            React.createElement("div", { className: "col-lg-2 property-section" },
                React.createElement("div", { style: { paddingTop: '20px' } },
                    React.createElement("b", null, "Revision Color Settings")),
                React.createElement("div", { style: { marginTop: '15px' } },
                    React.createElement("div", { style: { paddingTop: '10px' } },
                        React.createElement("label", { style: { display: 'block', marginBottom: '5px', fontWeight: 500 } }, "Insertion:"),
                        React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { id: "insertion-color", ref: insertionDrop, dataSource: revisionColorData, fields: fields, value: "byAuthor", placeholder: "Insertion", floatLabelType: "Never", width: "100%", change: onColorChange.bind(_this) })),
                    React.createElement("div", { style: { paddingTop: '10px' } },
                        React.createElement("label", { style: { display: 'block', marginBottom: '5px', fontWeight: 500 } }, "Deletion:"),
                        React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { id: "deletion-color", ref: deletionDrop, dataSource: revisionColorData, fields: fields, value: "byAuthor", placeholder: "Deletion", floatLabelType: "Never", width: "100%", change: onColorChange.bind(_this) })),
                    React.createElement("div", { style: { paddingTop: '10px' } },
                        React.createElement("label", { style: { display: 'block', marginBottom: '5px', fontWeight: 500 } }, "Inserted Rows:"),
                        React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { id: "inserted-rows-color", ref: insertedRowsDrop, dataSource: revisionColorData, fields: fields, value: "byAuthor", placeholder: "Inserted Rows", floatLabelType: "Never", width: "100%", change: onColorChange.bind(_this) })),
                    React.createElement("div", { style: { paddingTop: '10px' } },
                        React.createElement("label", { style: { display: 'block', marginBottom: '5px', fontWeight: 500 } }, "Deleted Rows:"),
                        React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { id: "deleted-rows-color", ref: deletedRowsDrop, dataSource: revisionColorData, fields: fields, value: "byAuthor", placeholder: "Deleted Rows", floatLabelType: "Never", width: "100%", change: onColorChange.bind(_this) }))),
                React.createElement("div", { style: { paddingTop: '15px', marginBottom: '10px' } },
                    React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "apply-btn", ref: applyBtnRef, cssClass: "e-primary", disabled: isApplyDisabled, onClick: onApply.bind(_this) }, "Apply")))),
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
exports.default = TrackChanges;
