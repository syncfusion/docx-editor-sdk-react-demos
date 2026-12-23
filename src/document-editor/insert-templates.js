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
exports.InsertTemplates = void 0;
var React = require("react");
var sample_base_1 = require("../common/sample-base");
var ej2_react_documenteditor_1 = require("@syncfusion/ej2-react-documenteditor");
var ej2_react_lists_1 = require("@syncfusion/ej2-react-lists");
var ej2_react_popups_1 = require("@syncfusion/ej2-react-popups");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_popups_1 = require("@syncfusion/ej2-popups");
var title_bar_1 = require("./title-bar");
var data_1 = require("./data");
require("./default.component.css");
ej2_react_documenteditor_1.DocumentEditorContainerComponent.Inject(ej2_react_documenteditor_1.Toolbar, ej2_react_documenteditor_1.Ribbon);
var templateListData = [
    {
        text: "Cover Page",
        description: "Provides the key details of the agreement.",
        category: "Drag or click the template to insert.",
        htmlAttributes: { draggable: true },
        id: 1,
        SfdtObject: data_1.insertTemplates_CoverPage
    },
    {
        text: "Acceptance",
        description: "Defines the criteria for deliverable acceptance.",
        category: "Drag or click the template to insert.",
        htmlAttributes: { draggable: true },
        id: 2,
        SfdtObject: data_1.insertTemplates_Acceptance
    },
    {
        text: "Confidentiality & Data Protection",
        description: "Governs confidential information, privacy, and data security requirements.",
        category: "Drag or click the template to insert.",
        htmlAttributes: { draggable: true },
        id: 3,
        SfdtObject: data_1.insertTemplates_Confidentiality
    },
    {
        text: "Intellectual Property",
        description: "Establishes ownership of intellectual property rights.",
        category: "Drag or click the template to insert.",
        htmlAttributes: { draggable: true },
        id: 4,
        SfdtObject: data_1.insertTemplates_IntellectualProp
    },
    {
        text: "Warranty & Liability",
        description: "Outlines warranty obligations and liability limitations.",
        category: "Drag or click the template to insert.",
        htmlAttributes: { draggable: true },
        id: 5,
        SfdtObject: data_1.insertTemplates_Warranty
    },
    {
        text: "Service Levels",
        description: "Defines agreed service performance standards.",
        category: "Drag or click the template to insert.",
        htmlAttributes: { draggable: true },
        id: 6,
        SfdtObject: data_1.insertTemplates_ServiceLevels
    },
    {
        text: "Change Control & Subcontracting",
        description: "Governs project changes and subcontracting arrangements.",
        category: "Drag or click the template to insert.",
        htmlAttributes: { draggable: true },
        id: 7,
        SfdtObject: data_1.insertTemplates_ChangeControl
    },
    {
        text: "SLA Targets",
        description: "Specifies service response and resolution commitments.",
        category: "Drag or click the template to insert.",
        htmlAttributes: { draggable: true },
        id: 8,
        SfdtObject: data_1.insertTemplates_SLATargets
    }
];
var InsertTemplates = /** @class */ (function (_super) {
    __extends(InsertTemplates, _super);
    function InsertTemplates(props) {
        var _this = _super.call(this, props) || this;
        _this.hostUrl = 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/';
        _this.dialogRef = null;
        _this.viewContainerRef = null;
        _this.getSfdtObjectByText = function (searchText) {
            var item = templateListData.find(function (obj) { return obj.text === searchText; });
            return item ? item.SfdtObject : null;
        };
        _this.getSfdtObjectById = function (id) {
            var item = templateListData.find(function (obj) { return obj.id.toString() === id.toString(); });
            return item ? item.SfdtObject : null;
        };
        _this.onLoadDefault = function () {
            _this.container.documentEditor.open(JSON.stringify(data_1.insertTemplates_Initial));
            _this.container.documentEditor.documentName = 'Insert Templates';
            _this.container.documentEditorSettings.showRuler = true;
            _this.container.documentEditor.showRestrictEditingPane(false);
            _this.titleBar.updateDocumentTitle();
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
        _this.itemTemplate = function (data) { return (React.createElement("div", { className: "doc-row", "data-id": data.id, style: {
                display: 'flex',
                alignItems: 'flex-start',
                width: '100%',
                padding: '6px 4px',
                boxSizing: 'border-box',
                gap: '8px'
            } },
            React.createElement("div", { style: {
                    display: 'flex',
                    flexDirection: 'column',
                    flex: 1,
                    minWidth: 0,
                    lineHeight: 1.3
                } },
                React.createElement("span", { className: "doc-title", title: data.text, style: {
                        fontWeight: 600,
                        fontSize: '13px',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                    } }, data.text),
                React.createElement("span", { className: "doc-desc", title: data.description, style: {
                        fontSize: '11px',
                        color: '#6b7280',
                        marginTop: '2px',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        wordBreak: 'break-word'
                    } }, data.description)),
            React.createElement(ej2_react_buttons_1.ButtonComponent, { type: "button", className: "e-de-view-btn", "data-id": data.id, title: "View Template", "aria-label": "View Template", style: {
                    marginLeft: 'auto',
                    flexShrink: 0,
                    fontWeight: 400,
                    background: 'transparent', boxShadow: 'none',
                    borderColor: 'transparent', borderRadius: '0px',
                    color: 'inherit', fontSize: '16px',
                    padding: '2px 4px',
                    lineHeight: 1
                } },
                React.createElement("span", { className: "e-icons e-eye" })))); };
        _this.state = {
            isDialogOpen: false,
            viewTemplateName: "Preview Template"
        };
        return _this;
    }
    InsertTemplates.prototype.openDoc = function (fragmentName) {
        var _this = this;
        var sfdtObj = this.getSfdtObjectByText(fragmentName);
        if (!sfdtObj) {
            return;
        }
        this.setState({ viewTemplateName: fragmentName });
        this.setState({ isDialogOpen: true });
        setTimeout(function () {
            var _a, _b;
            (_a = _this.viewContainerRef) === null || _a === void 0 ? void 0 : _a.documentEditor.open(JSON.stringify(sfdtObj));
            (_b = _this.viewContainerRef) === null || _b === void 0 ? void 0 : _b.documentEditor.resize();
        }, 0);
    };
    InsertTemplates.prototype.dialogOpen = function () {
        var _this = this;
        this.setState({ isDialogOpen: true });
        setTimeout(function () {
            var _a, _b;
            (_b = (_a = _this.viewContainerRef) === null || _a === void 0 ? void 0 : _a.documentEditor) === null || _b === void 0 ? void 0 : _b.resize();
        }, 0);
    };
    InsertTemplates.prototype.dialogClose = function () {
        this.setState({ isDialogOpen: false });
    };
    InsertTemplates.prototype.pasteSfdt = function (idOrText) {
        if (!this.container) {
            return;
        }
        var sfdtObj = this.getSfdtObjectById(idOrText);
        if (!sfdtObj) {
            sfdtObj = this.getSfdtObjectByText(idOrText.toString());
        }
        if (sfdtObj != null) {
            this.container.documentEditor.editor.paste(JSON.stringify(sfdtObj));
            this.container.documentEditor.focusIn();
        }
        if (this.listRef) {
            this.listRef.selectItem(undefined);
        }
    };
    InsertTemplates.prototype.rendereComplete = function () {
        var _this = this;
        this.container.documentEditor.pageOutline = '#E0E0E0';
        this.container.documentEditor.acceptTab = true;
        this.container.documentEditor.resize();
        this.titleBar = new title_bar_1.TitleBar(document.getElementById('documenteditor_titlebar'), this.container.documentEditor, true);
        this.onLoadDefault();
        this.titleBar.showButtons(false);
        var listDivElement = document.getElementById('listView');
        if (listDivElement) {
            listDivElement.addEventListener('click', function (e) {
                var target = e.target;
                var button = target.closest('.e-de-view-btn');
                if (button) {
                    e.stopPropagation();
                    e.preventDefault();
                    var id_1 = button.getAttribute('data-id');
                    var row = templateListData.find(function (x) { return x.id.toString() === id_1; });
                    if (row) {
                        _this.openDoc(row.text);
                    }
                }
                else {
                    var docRow = target.closest('.doc-row');
                    if (docRow) {
                        e.stopPropagation();
                        e.preventDefault();
                        var id_2 = docRow.getAttribute('data-id');
                        var row = templateListData.find(function (x) { return x.id.toString() === id_2; });
                        if (row) {
                            _this.pasteSfdt(row.text);
                        }
                    }
                }
            });
            listDivElement.addEventListener('dragstart', function (event) {
                var target = event.target;
                var fragmentName = target.innerText.split('\n')[0];
                if (fragmentName) {
                    event.dataTransfer.setData('Text', fragmentName);
                    target.classList.add('de-drag-target');
                }
            });
            document.getElementById('container').addEventListener('dragover', function (event) {
                event.preventDefault();
            });
            document.getElementById('container').addEventListener('drop', function (event) {
                event.preventDefault();
                var fragmentName = event.dataTransfer.getData('Text');
                _this.container.documentEditor.selection.select({
                    x: event.offsetX,
                    y: event.offsetY,
                    extend: false,
                });
                var row = templateListData.find(function (x) { return x.text === fragmentName; });
                if (row) {
                    _this.pasteSfdt(row.id);
                }
            });
            document.addEventListener('dragend', function (event) {
                var target = event.target;
                if (target && target.classList.contains('de-drag-target')) {
                    target.classList.remove('de-drag-target');
                }
            });
        }
    };
    InsertTemplates.prototype.render = function () {
        var _this = this;
        return (React.createElement("div", { className: "control-pane" },
            React.createElement("div", { className: "control-section" },
                React.createElement("div", { id: "documenteditor_titlebar", className: "e-de-ctn-title" }),
                React.createElement("div", { className: "col-lg-3 control-section", style: {
                        paddingRight: 'inherit',
                        paddingTop: '0px',
                        paddingLeft: '5px',
                        height: 'calc(100vh - 230px)',
                        overflowBlock: 'auto'
                    } },
                    React.createElement("h5", null,
                        React.createElement("label", { style: { display: 'block', margin: '1px', paddingTop: '5px' } }, "Insert Templates by Click or Drag")),
                    React.createElement(ej2_react_lists_1.ListViewComponent, { id: "listView", ref: function (scope) {
                            _this.listRef = scope;
                        }, dataSource: templateListData, cssClass: "e-de-template-list", template: this.itemTemplate })),
                React.createElement("div", { className: "col-lg-9 control-section", style: { display: 'block', height: 'calc(100vh - 230px)', padding: '10px' } },
                    React.createElement(ej2_react_documenteditor_1.DocumentEditorContainerComponent, { id: "container", ref: function (scope) {
                            _this.container = scope;
                        }, style: { display: 'block' }, height: "100%", toolbarMode: "Ribbon", serviceUrl: this.hostUrl, enableToolbar: true, locale: "en-US", fileMenuItems: ['New', 'Open', {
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
            React.createElement(ej2_react_popups_1.DialogComponent, { id: "defaultDialog", ref: function (dialog) {
                    _this.dialogRef = dialog;
                }, visible: this.state.isDialogOpen, minHeight: '90%', width: '90%', height: '90%', isModal: true, open: this.dialogOpen.bind(this), close: this.dialogClose.bind(this) },
                React.createElement("div", null,
                    React.createElement("div", { className: "e-de-ctn-title", style: { display: 'flow-root', height: '36px', paddingLeft: '15px', paddingTop: '5px' } },
                        React.createElement("label", { style: { float: 'left', fontSize: '12px', lineHeight: '26px', fontWeight: 400, textOverflow: 'ellipsis',
                                whiteSpace: 'pre', overflow: 'hidden', userSelect: 'none' }, title: this.state.viewTemplateName }, this.state.viewTemplateName),
                        React.createElement(ej2_react_buttons_1.ButtonComponent, { style: {
                                float: 'right',
                                fontWeight: 400,
                                background: 'transparent',
                                boxShadow: 'none',
                                borderColor: 'transparent',
                                borderRadius: '0px',
                                color: 'inherit',
                                fontSize: '12px'
                            }, title: "Close", ref: function (btn) {
                                if (btn === null || btn === void 0 ? void 0 : btn.element) {
                                    btn.element.onclick = function () {
                                        _this.setState({ isDialogOpen: false });
                                    };
                                }
                            } },
                            React.createElement("span", { className: 'e-icons e-close' }))),
                    React.createElement("div", { style: { display: 'block', height: 'calc(100vh - 180px)' } },
                        React.createElement(ej2_react_documenteditor_1.DocumentEditorContainerComponent, { showPropertiesPane: false, id: "viewContainer", ref: function (container) {
                                _this.viewContainerRef = container;
                            }, height: "100%", style: { display: 'block' }, serviceUrl: this.hostUrl, restrictEditing: true, zIndex: 3000, enableToolbar: false, locale: "en-US" })))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This example demonstrates how to insert a selected template at the current cursor position by clicking a template item or dragging and dropping it into the DOCX Editor.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This example showcases the template insertion capabilities of the DOCX Editor, including:"),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null, "Insert template content at the current cursor position"),
                    React.createElement("li", null, "Drag and drop templates directly into the editor"),
                    React.createElement("li", null, "Preview templates in read-only mode")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("p", { style: { display: 'block' } },
                            React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/word/word-processor/react/how-to/insert-text-in-current-position", rel: "noopener noreferrer" }, "Insert content at cursor"))),
                    React.createElement("li", null,
                        React.createElement("p", { style: { display: 'block' } },
                            React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/word/word-processor/react/how-to/read-by-default", rel: "noopener noreferrer" }, "Open document in read only mode"))),
                    React.createElement("li", null,
                        React.createElement("p", { style: { display: 'block' } },
                            React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/document-editor/index-default", rel: "noopener noreferrer" }, "API Reference")))),
                React.createElement("p", { style: { display: 'block' } },
                    "Looking for the full React DOCX Editor overview, features, pricing, and documentation? Visit the",
                    ' ',
                    React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/docx-editor-sdk/react-docx-editor", rel: "noopener noreferrer" }, "React DOCX Editor"),
                    ' ',
                    "page.")),
            React.createElement("style", null, "\n                        .e-de-template-list .e-list-item {\n                            height: auto !important;\n                        }\n\n                        .doc-row {\n                            display: flex;\n                            align-items: center;\n                            width: 100%;\n                        }\n\n                        .doc-title {\n                            flex: 1;\n                            overflow: hidden;\n                            text-overflow: ellipsis;\n                            white-space: nowrap;\n                        }\n\n                        .e-de-view-btn {\n                            margin-left: auto;\n                        }\n                    ")));
    };
    return InsertTemplates;
}(sample_base_1.SampleBase));
exports.InsertTemplates = InsertTemplates;
