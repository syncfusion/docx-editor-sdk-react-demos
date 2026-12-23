"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
var react_1 = require("react");
var ej2_react_documenteditor_1 = require("@syncfusion/ej2-react-documenteditor");
var title_bar_1 = require("./title-bar");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
require("./default.component.css");
var data_1 = require("./data");
var sample_base_1 = require("../common/sample-base");
var ej2_popups_1 = require("@syncfusion/ej2-popups");
// Inject required modules
ej2_react_documenteditor_1.DocumentEditorContainerComponent.Inject(ej2_react_documenteditor_1.Toolbar, ej2_react_documenteditor_1.Ribbon);
var RibbonCustomization = function () {
    (0, react_1.useEffect)(function () {
        (0, sample_base_1.updateSampleSection)();
        rendereComplete();
    }, []);
    var hostUrl = "https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/";
    var containerRef = (0, react_1.useRef)(null);
    var titleBar;
    // Refs for checkboxes
    var showHomeTabCheckBoxRef = (0, react_1.useRef)(null);
    var showClipboardCheckBoxRef = (0, react_1.useRef)(null);
    var showItemCheckBoxRef = (0, react_1.useRef)(null);
    var enableItemCheckBoxRef = (0, react_1.useRef)(null);
    var onLoadDefault = function () {
        containerRef.current.documentEditor.open(JSON.stringify(data_1.defaultDocument));
        containerRef.current.documentEditor.documentName = "Ribbon Customization";
        titleBar.updateDocumentTitle();
        containerRef.current.documentChange = function () {
            titleBar.updateDocumentTitle();
            containerRef.current.documentEditor.focusIn();
        };
    };
    var rendereComplete = function () {
        containerRef.current.documentEditor.pageOutline = "#E0E0E0";
        containerRef.current.documentEditor.acceptTab = true;
        containerRef.current.documentEditor.resize();
        titleBar = new title_bar_1.TitleBar(document.getElementById("documenteditor_titlebar"), containerRef.current.documentEditor, true);
        onLoadDefault();
        titleBar.showButtons(false);
    };
    // Home tab visibility change handler
    var homeTabChange = function (args) {
        // Show/hide the Home tab
        containerRef.current.ribbon.showTab('Home', args.checked);
    };
    // Clipboard group visibility change handler
    var clipboardGroupChange = function (args) {
        // Show/hide the Clipboard group in Home tab
        containerRef.current.ribbon.showGroup({ tabId: 'Home', index: 1 }, args.checked);
    };
    // Bold & Italic items visibility change handler
    var itemVisibilityChange = function (args) {
        // Show/hide Bold & Italic items in Home tab
        containerRef.current.ribbon.showItems({ tabId: 'Home', groupIndex: 2, itemIndexes: [5, 6] }, args.checked);
    };
    // Underline item enable/disable handler
    var itemEnableChange = function (args) {
        // Enable/disable Underline item in Home tab
        containerRef.current.ribbon.enableItems({ tabId: 'Home', groupIndex: 2, itemIndexes: [7] }, args.checked);
    };
    var fileMenuItemClick = function (args) {
        if (args.item.id) {
            var value = args.item.id;
            var sampleName = containerRef.current.documentEditor.documentName === '' ? 'sample' : containerRef.current.documentEditor.documentName;
            switch (value) {
                case 'docx':
                    containerRef.current.documentEditor.save(sampleName, 'Docx');
                    break;
                case 'sfdt':
                    containerRef.current.documentEditor.save(sampleName, 'Sfdt');
                    break;
                case 'text':
                    containerRef.current.documentEditor.save(sampleName, 'Txt');
                    break;
                case 'dotx':
                    containerRef.current.documentEditor.save(sampleName, 'Dotx');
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
        var url = containerRef.current.documentEditor.serviceUrl + 'Export';
        var http = new XMLHttpRequest();
        http.open('POST', url);
        http.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
        http.responseType = 'blob';
        var sfdt = {
            Content: containerRef.current.documentEditor.serialize(),
            Filename: containerRef.current.documentEditor.documentName,
            Format: '.' + format,
        };
        http.onload = function () {
            if (http.status === 200) {
                var responseData = http.response;
                var blobUrl = URL.createObjectURL(responseData);
                var downloadLink = document.createElement('a');
                downloadLink.href = blobUrl;
                downloadLink.download = containerRef.current.documentEditor.documentName + '.' + format.toLowerCase();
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
        React.createElement("div", { className: "col-lg-9 control-section" },
            React.createElement("div", { id: 'documenteditor_titlebar', className: "e-de-ctn-title" }),
            React.createElement("div", { id: "documenteditor_container_body", style: { "display": "block", "height": "calc(100vh - 230px)" } },
                React.createElement(ej2_react_documenteditor_1.DocumentEditorContainerComponent, { id: "container", ref: containerRef, style: { 'display': 'block' }, height: '100%', serviceUrl: hostUrl, enableToolbar: true, toolbarMode: 'Ribbon', ribbonLayout: 'Classic', locale: 'en-US', fileMenuItems: ['New', 'Open', {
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
                        }, 'Print'], fileMenuItemClick: fileMenuItemClick }))),
        React.createElement("div", { className: "col-lg-3 property-section" },
            React.createElement("div", { className: "property-panel-header" }, "Customize Ribbon"),
            React.createElement("div", { className: "content-wrapper" },
                React.createElement(ej2_react_buttons_1.CheckBoxComponent, { id: "showHomeTab", title: "Show/Hide the Home tab", label: 'Show/Hide Home Tab', ref: showHomeTabCheckBoxRef, checked: true, change: homeTabChange })),
            React.createElement("br", null),
            React.createElement("div", { className: "content-wrapper" },
                React.createElement(ej2_react_buttons_1.CheckBoxComponent, { id: "showClipboard", title: "Show/Hide the Clipboard group in Home tab", label: 'Show/Hide Clipboard Group', ref: showClipboardCheckBoxRef, checked: true, change: clipboardGroupChange })),
            React.createElement("br", null),
            React.createElement("div", { className: "content-wrapper" },
                React.createElement(ej2_react_buttons_1.CheckBoxComponent, { id: "showItem", title: "Show/Hide the items in Insert Tab", label: 'Show/Hide Bold & Italic Items', ref: showItemCheckBoxRef, checked: true, change: itemVisibilityChange })),
            React.createElement("br", null),
            React.createElement("div", { className: "content-wrapper" },
                React.createElement(ej2_react_buttons_1.CheckBoxComponent, { id: "enableItem", title: "Enable/Disable the items in Insert Tab", label: 'Enable/Disable Underline Item', ref: enableItemCheckBoxRef, checked: true, change: itemEnableChange })),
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
exports.default = RibbonCustomization;
