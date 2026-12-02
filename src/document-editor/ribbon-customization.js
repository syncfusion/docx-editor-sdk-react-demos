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
exports.RibbonCustomization = void 0;
var React = require("react");
var sample_base_1 = require("../common/sample-base");
var ej2_react_documenteditor_1 = require("@syncfusion/ej2-react-documenteditor");
var title_bar_1 = require("./title-bar");
require("./default.component.css");
var data_1 = require("./data");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_popups_1 = require("@syncfusion/ej2-popups");
ej2_react_documenteditor_1.DocumentEditorContainerComponent.Inject(ej2_react_documenteditor_1.Ribbon);
var RibbonCustomization = /** @class */ (function (_super) {
    __extends(RibbonCustomization, _super);
    function RibbonCustomization() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.hostUrl = 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/';
        // Home tab visibility change handler
        _this.homeTabChange = function (args) {
            // Show/hide the Home tab
            _this.container.ribbon.showTab('Home', args.checked);
        };
        // Clipboard group visibility change handler
        _this.clipboardGroupChange = function (args) {
            // Show/hide the Clipboard group in Home tab
            _this.container.ribbon.showGroup({ tabId: 'Home', index: 1 }, args.checked);
        };
        // Bold & Italic items visibility change handler
        _this.itemVisibilityChange = function (args) {
            // Show/hide Bold & Italic items in Home tab
            _this.container.ribbon.showItems({ tabId: 'Home', groupIndex: 2, itemIndexes: [5, 6] }, args.checked);
        };
        // Underline item enable/disable handler
        _this.itemEnableChange = function (args) {
            // Enable/disable Underline item in Home tab
            _this.container.ribbon.enableItems({ tabId: 'Home', groupIndex: 2, itemIndexes: [7] }, args.checked);
        };
        _this.onLoadDefault = function () {
            _this.container.documentEditor.open(JSON.stringify(data_1.defaultDocument));
            _this.container.documentEditor.documentName = 'Ribbon Customization';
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
        return _this;
    }
    RibbonCustomization.prototype.rendereComplete = function () {
        this.container.documentEditor.pageOutline = '#E0E0E0';
        this.container.documentEditor.acceptTab = true;
        this.container.documentEditor.resize();
        this.titleBar = new title_bar_1.TitleBar(document.getElementById('documenteditor_titlebar'), this.container.documentEditor, true);
        this.onLoadDefault();
        // Initialize the checkboxes
        this.showHomeTabCheckBox.checked = true;
        this.showClipboardCheckBox.checked = true;
        this.showItemCheckBox.checked = true;
        this.enableItemCheckBox.checked = true;
    };
    RibbonCustomization.prototype.render = function () {
        var _this = this;
        return (React.createElement("div", { className: 'control-pane' },
            React.createElement("div", { className: "col-lg-9 control-section" },
                React.createElement("div", { id: 'documenteditor_titlebar', className: "e-de-ctn-title" }),
                React.createElement("div", { id: "documenteditor_container_body", style: { "display": "block", "height": "calc(100vh - 230px)" } },
                    React.createElement(ej2_react_documenteditor_1.DocumentEditorContainerComponent, { id: "container", ref: function (scope) { _this.container = scope; }, style: { 'display': 'block' }, height: '100%', toolbarMode: 'Ribbon', serviceUrl: this.hostUrl, enableToolbar: true, ribbonLayout: 'Classic', locale: 'en-US', fileMenuItems: ['New', 'Open', {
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
                React.createElement("div", { className: "property-panel-header" }, "Customize Ribbon"),
                React.createElement("div", { className: "content-wrapper" },
                    React.createElement(ej2_react_buttons_1.CheckBoxComponent, { id: "showHomeTab", title: "Show/Hide the Home tab", label: 'Show/Hide Home Tab', ref: function (scope) { _this.showHomeTabCheckBox = scope; }, checked: true, change: this.homeTabChange })),
                React.createElement("br", null),
                React.createElement("div", { className: "content-wrapper" },
                    React.createElement(ej2_react_buttons_1.CheckBoxComponent, { id: "showClipboard", title: "Show/Hide the Clipboard group in Home tab", label: 'Show/Hide Clipboard Group', ref: function (scope) { _this.showClipboardCheckBox = scope; }, checked: true, change: this.clipboardGroupChange })),
                React.createElement("br", null),
                React.createElement("div", { className: "content-wrapper" },
                    React.createElement(ej2_react_buttons_1.CheckBoxComponent, { id: "showItem", title: "Show/Hide the items in Insert Tab", label: 'Show/Hide Bold & Italic Items', ref: function (scope) { _this.showItemCheckBox = scope; }, checked: true, change: this.itemVisibilityChange })),
                React.createElement("br", null),
                React.createElement("div", { className: "content-wrapper" },
                    React.createElement(ej2_react_buttons_1.CheckBoxComponent, { id: "enableItem", title: "Enable/Disable the items in Insert Tab", label: 'Enable/Disable Underline Item', ref: function (scope) { _this.enableItemCheckBox = scope; }, checked: true, change: this.itemEnableChange })),
                React.createElement("br", null)),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This example shows how to customize the Document Editor's Ribbon UI by showing or hiding tabs, groups, and items.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "The Microsoft Word-style Ribbon UI in the Document Editor provides a high level of customization, allowing you to adapt the built-in tabs, groups, and commands to fit your application's unique requirements. This example demonstrates how to customize the ribbon in the Document Editor by showing or hiding tabs, groups, and items."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("p", null, "The Document Editor Ribbon UI allows you to:"),
                React.createElement("ul", null,
                    React.createElement("li", null, "Personalize built-in tabs, groups, and items"),
                    React.createElement("li", null, "Modify predefined file menu options"),
                    React.createElement("li", null, "Add a customized backstage menu (automatically hides the default file menu)"),
                    React.createElement("li", null, "Show/hide existing ribbon tabs like Home tab or Insert tab"),
                    React.createElement("li", null, "Show/hide existing groups and items within groups"),
                    React.createElement("li", null, "Enable/disable specific items in groups"),
                    React.createElement("li", null, "Create new custom tabs, groups within existing tabs, and items within existing groups")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("p", { style: { "display": "block" } },
                            React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/word/word-processor/react/ribbon", rel: "noopener noreferrer" }, "Ribbon in React DOCX Editor"))),
                    React.createElement("li", null,
                        React.createElement("p", { style: { "display": "block" } },
                            React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/word/word-processor/react/how-to/customize-ribbon", rel: "noopener noreferrer" }, "How to Customize Ribbon in React DOCX Editor"))),
                    React.createElement("li", null,
                        React.createElement("p", { style: { "display": "block" } },
                            React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/document-editor/index-default", rel: "noopener noreferrer" }, "API Reference")))),
                React.createElement("p", { style: { "display": "block" } },
                    "Looking for the full React DOCX Editor overview, features, pricing, and documentation? Visit the ",
                    " ",
                    React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/docx-editor-sdk/react-docx-editor", rel: "noopener noreferrer" }, "React DOCX Editor"),
                    " page."))));
    };
    return RibbonCustomization;
}(sample_base_1.SampleBase));
exports.RibbonCustomization = RibbonCustomization;
