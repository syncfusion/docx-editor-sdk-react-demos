"use strict";
var _this = this;
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
var react_1 = require("react");
var sample_base_1 = require("../common/sample-base");
var ej2_react_documenteditor_1 = require("@syncfusion/ej2-react-documenteditor");
var title_bar_1 = require("./title-bar");
var ej2_react_dropdowns_1 = require("@syncfusion/ej2-react-dropdowns");
require("./default.component.css");
var data_1 = require("./data");
var ej2_popups_1 = require("@syncfusion/ej2-popups");
ej2_react_documenteditor_1.DocumentEditorContainerComponent.Inject(ej2_react_documenteditor_1.Toolbar, ej2_react_documenteditor_1.Ribbon);
// tslint:disable:max-line-length
var DocumentProtection = function () {
    (0, react_1.useEffect)(function () {
        (0, sample_base_1.updateSampleSection)();
        rendereComplete();
    }, []);
    var hostUrl = "https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/";
    var container = (0, react_1.useRef)(null);
    var titleBar;
    var settings = { showRuler: true };
    var userList = ["engineer@mycompany.com", "manager@mycompany.com"];
    var onChange = function (event) {
        container.current.documentEditor.currentUser = event.value;
    };
    var onLoadDefault = function () {
        container.current.documentEditor.open(JSON.stringify(data_1.dataProtection));
        container.current.documentEditor.documentName = "Document Protection";
        titleBar.updateDocumentTitle();
        container.current.documentChange = function () {
            titleBar.updateDocumentTitle();
            container.current.documentEditor.focusIn();
        };
    };
    var rendereComplete = function () {
        container.current.showPropertiesPane = false;
        container.current.documentEditor.currentUser = "engineer@mycompany.com";
        // container.documentEditor.pageOutline = '#E0E0E0';
        // container.documentEditor.acceptTab = true;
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
    return (React.createElement("div", { className: "control-pane" },
        React.createElement("div", { className: "col-lg-9 control-section" },
            React.createElement("div", { id: "documenteditor_titlebar", className: "e-de-ctn-title" }),
            React.createElement("div", { id: "documenteditor_container_body", style: { "display": "block", "height": "calc(100vh - 230px)" } },
                React.createElement(ej2_react_documenteditor_1.DocumentEditorContainerComponent, { id: "container", ref: container, style: { display: "block" }, height: "100%", toolbarMode: "Ribbon", serviceUrl: hostUrl, enableToolbar: true, locale: "en-US", documentEditorSettings: settings, fileMenuItems: ['New', 'Open', {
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
            React.createElement("div", { className: "property-panel-header" }, "User Permission"),
            React.createElement("table", { id: "property", title: "User Permission", style: { width: "100%", marginTop: "10px" } },
                React.createElement("tbody", null,
                    React.createElement("tr", null,
                        React.createElement("td", { className: "left-side" },
                            React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { id: "ddlelement", dataSource: userList, change: onChange.bind(_this), placeholder: "Select a game", value: userList[0], popupHeight: "220px" })))))),
        React.createElement("div", { id: "action-description" },
            React.createElement("p", null, "This example demonstrates document protection support in document editor to restrict the types of changes can be made to the document by a user/user group.")),
        React.createElement("div", { id: "description" },
            React.createElement("div", null,
                React.createElement("p", null, "In this demo, the Document editor opens a protected document that includes permitted ranges for two users identified by email: each user is authorized to edit a separate text area."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("p", null, "You can switch between the current user to edit different parts by selecting dropdown list in User permissions pane."),
                React.createElement("p", null, "User can add the user in dropdown who have editing permission in document by using addItem method."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("p", { style: { "display": "block" } },
                            React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/word/word-processor/react/restrict-editing", rel: "noopener noreferrer" }, "Restrict Editing in React DOCX Editor"))),
                    React.createElement("li", null,
                        React.createElement("p", { style: { "display": "block" } },
                            React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/document-editor/index-default", rel: "noopener noreferrer" }, "API Reference")))),
                React.createElement("p", { style: { "display": "block" } },
                    "Looking for the full React DOCX Editor overview, features, pricing, and documentation? Visit the ",
                    " ",
                    React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/docx-editor-sdk/react-docx-editor", rel: "noopener noreferrer" }, "React DOCX Editor"),
                    " page.")))));
};
exports.default = DocumentProtection;
