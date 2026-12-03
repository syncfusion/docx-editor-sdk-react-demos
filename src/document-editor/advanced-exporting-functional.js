"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var ej2_popups_1 = require("@syncfusion/ej2-popups");
var React = require("react");
var react_1 = require("react");
var sample_base_1 = require("../common/sample-base");
var ej2_react_documenteditor_1 = require("@syncfusion/ej2-react-documenteditor");
var title_bar_1 = require("./title-bar");
var ej2_react_splitbuttons_1 = require("@syncfusion/ej2-react-splitbuttons");
var ej2_react_lists_1 = require("@syncfusion/ej2-react-lists");
var data_1 = require("./data");
require("./default.component.css");
ej2_react_documenteditor_1.DocumentEditorContainerComponent.Inject(ej2_react_documenteditor_1.Toolbar, ej2_react_documenteditor_1.Ribbon);
// tslint:disable:max-line-length
var AdvancedExportingView = function () {
    (0, react_1.useEffect)(function () {
        (0, sample_base_1.updateSampleSection)();
        rendereComplete();
    }, []);
    var hostUrl = "https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/";
    var container = (0, react_1.useRef)(null);
    var titleBar;
    var onLoadDefault = function () {
        // tslint:disable
        container.current.documentEditor.open(JSON.stringify(data_1.defaultDocument));
        container.current.documentEditor.documentName = "Getting Started";
        titleBar.updateDocumentTitle();
        // Initialize toolbar export dropdown
        initializeToolbarExportDropdown();
        container.current.documentChange = function () {
            titleBar.updateDocumentTitle();
            container.current.documentEditor.focusIn();
        };
        // tslint:enable
    };
    var initializeToolbarExportDropdown = function () {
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
        var ddbOption = { target: '#listview-toolbar', cssClass: 'e-caret-hide' };
        var drpDownBtn = new ej2_react_splitbuttons_1.DropDownButton(ddbOption);
        var listviewInstance = new ej2_react_lists_1.ListView({
            dataSource: dataSource,
            fields: { text: 'text', groupBy: 'category' },
            select: function (args) {
                // Use the same fileMenuItemClick handler logic for toolbar export
                var value = args.data.id;
                if (value === 'docx' || value === 'sfdt' || value === 'text' || value === 'dotx') {
                    // Client-side export
                    var formatMap = { 'docx': 'Docx', 'sfdt': 'Sfdt', 'text': 'Txt', 'dotx': 'Dotx' };
                    container.current.documentEditor.save('Sample', formatMap[value]);
                }
                else {
                    // Server-side export - route through fileMenuItemClick logic
                    fileMenuItemClick({ item: { id: value } });
                }
                args.item.classList.remove('e-active');
            },
        });
        drpDownBtn.appendTo('#dropdownbtn-toolbar');
        listviewInstance.appendTo('#listview-toolbar');
        // tslint:enable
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
                    formatSaveMenu('Pdf');
                    break;
                case 'html':
                    formatSaveMenu('Html');
                    break;
                case 'odt':
                    formatSaveMenu('Odt');
                    break;
                case 'md':
                    formatSaveMenu('Md');
                    break;
                case 'rtf':
                    formatSaveMenu('Rtf');
                    break;
                case 'wordml':
                    formatSaveMenu('Xml');
                    break;
            }
        }
    };
    var formatSaveMenu = function (type) {
        var element = document.getElementById('container');
        (0, ej2_popups_1.createSpinner)({
            target: element
        });
        (0, ej2_popups_1.showSpinner)(element);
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
    var rendereComplete = function () {
        container.current.documentEditor.pageOutline = "#E0E0E0";
        container.current.documentEditor.acceptTab = true;
        container.current.documentEditorSettings.showRuler = true;
        container.current.documentEditor.resize();
        titleBar = new title_bar_1.TitleBar(document.getElementById("documenteditor_titlebar"), container.current.documentEditor, true);
        onLoadDefault();
    };
    return (React.createElement("div", { className: 'control-pane' },
        React.createElement("div", { className: 'control-section' },
            React.createElement("div", { id: 'documenteditor_titlebar', className: "e-de-ctn-title" }),
            React.createElement("div", { id: "documenteditor_container_body", style: { "display": "block", "height": "calc(100vh - 230px)" } },
                React.createElement(ej2_react_documenteditor_1.DocumentEditorContainerComponent, { id: "container", ref: container, style: { display: "block" }, height: "100%", toolbarMode: 'Ribbon', serviceUrl: hostUrl, enableToolbar: true, locale: "en-US", fileMenuItems: ['New', 'Open', {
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
        React.createElement("div", { id: "action-description" },
            React.createElement("p", null, "This example illustrates how to efficiently export a document to various formats using the DocumentEditor.")),
        React.createElement("div", { id: "description" },
            React.createElement("p", null, "This example illustrates how to efficiently export a document to various formats using the DocumentEditor. You can seamlessly convert your content into formats such as PDF, RTF, HTML, ODT, WordML, Plain Text, Word Template, and Markdown."),
            React.createElement("p", null,
                React.createElement("strong", null, "Key Features")),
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
exports.default = AdvancedExportingView;
