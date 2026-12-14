"use strict";
var _this = this;
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
var react_1 = require("react");
var sample_base_1 = require("../common/sample-base");
var ej2_react_documenteditor_1 = require("@syncfusion/ej2-react-documenteditor");
var title_bar_1 = require("./title-bar");
require("./default.component.css");
var data_1 = require("./data");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_react_buttons_2 = require("@syncfusion/ej2-react-buttons");
var ej2_popups_1 = require("@syncfusion/ej2-popups");
ej2_react_documenteditor_1.DocumentEditorContainerComponent.Inject(ej2_react_documenteditor_1.Toolbar);
// tslint:disable:max-line-length
var ColorPickerCustomization = function () {
    (0, react_1.useEffect)(function () {
        (0, sample_base_1.updateSampleSection)();
        rendereComplete();
    }, []);
    var hostUrl = "https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/";
    var container = (0, react_1.useRef)(null);
    var palleteRadio = (0, react_1.useRef)(null);
    var pickerRadio = (0, react_1.useRef)(null);
    var titleBar;
    var onLoadDefault = function () {
        container.current.documentEditor.open(JSON.stringify(data_1.defaultDocument));
        container.current.documentEditor.documentName = "Getting Started";
        container.current.documentEditorSettings.showRuler = true;
        container.current.documentEditorSettings.colorPickerSettings = { mode: 'Palette', modeSwitcher: true, showButtons: true };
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
    };
    var initializePicker = function (args) {
        var isPicker = pickerRadio.current.checked;
        if (isPicker) {
            container.current.documentEditorSettings.colorPickerSettings = { mode: 'Picker' };
        }
    };
    var initializePalette = function (args) {
        var isPalette = palleteRadio.current.checked;
        if (isPalette) {
            container.current.documentEditorSettings.colorPickerSettings = { mode: 'Palette' };
        }
    };
    var showButtons = function (args) {
        container.current.documentEditorSettings.colorPickerSettings = { showButtons: args.checked };
    };
    var modeSwitch = function (args) {
        container.current.documentEditorSettings.colorPickerSettings = { modeSwitcher: args.checked };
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
        React.createElement("div", null,
            React.createElement("div", { className: "control-section col-lg-9" },
                React.createElement("div", { id: "documenteditor_titlebar", className: "e-de-ctn-title" }),
                React.createElement("div", { id: "documenteditor_container_body", style: { "display": "block", "height": "calc(100vh - 230px)" } },
                    React.createElement(ej2_react_documenteditor_1.DocumentEditorContainerComponent, { id: "container", ref: container, style: { display: "block" }, height: "100%", serviceUrl: hostUrl, enableToolbar: true, locale: "en-US", fileMenuItems: ['New', 'Open', {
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
                React.createElement("div", { style: { paddingTop: '20px' } },
                    React.createElement("b", null, "Color picker settings")),
                React.createElement("table", { style: { marginTop: '20px', marginBottom: '30px' } },
                    React.createElement("tbody", null,
                        React.createElement("tr", null,
                            React.createElement("td", { style: { width: '50%', paddingTop: '20px' } },
                                React.createElement("div", null,
                                    React.createElement(ej2_react_buttons_1.RadioButtonComponent, { label: "Picker", name: "state", value: "Picker", change: initializePicker.bind(_this), ref: pickerRadio }))),
                            React.createElement("td", { style: { width: '50%', paddingTop: '20px' } },
                                React.createElement("div", null,
                                    React.createElement(ej2_react_buttons_1.RadioButtonComponent, { checked: true, label: 'Palette', name: 'state', value: 'Palette', change: initializePalette.bind(_this), ref: palleteRadio })))),
                        React.createElement("tr", null,
                            React.createElement("td", { style: { width: '50%', paddingTop: '20px', paddingRight: '20px' } },
                                React.createElement("div", null,
                                    React.createElement(ej2_react_buttons_2.CheckBoxComponent, { checked: true, label: 'Show Buttons', change: showButtons.bind(_this) }))),
                            React.createElement("td", { style: { width: '50%', paddingTop: '20px' } },
                                React.createElement("div", null,
                                    React.createElement(ej2_react_buttons_2.CheckBoxComponent, { checked: true, label: 'Mode Switcher', change: modeSwitch.bind(_this) })))))))),
        React.createElement("div", { id: "action-description" },
            React.createElement("p", null, "This example explains how to customize the color picker used for font, border color in Document.")),
        React.createElement("div", { id: "description" },
            React.createElement("p", null,
                React.createElement("strong", null, "Key Features")),
            React.createElement("p", null, "Color picker's can be customized for the default apperance as Picker or Palette mode for font, border color."),
            React.createElement("p", null,
                React.createElement("strong", null, "Documentation Links")),
            React.createElement("ul", null,
                React.createElement("li", null,
                    React.createElement("p", { style: { "display": "block" } },
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/word/word-processor/react/how-to/customize-color-picker", rel: "noopener noreferrer" }, "How to Customize Color Picker in React DOCX Editor"))),
                React.createElement("li", null,
                    React.createElement("p", { style: { "display": "block" } },
                        React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/document-editor/index-default", rel: "noopener noreferrer" }, "API Reference")))),
            React.createElement("p", { style: { "display": "block" } },
                "Looking for the full React DOCX Editor overview, features, pricing, and documentation? Visit the ",
                " ",
                React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/docx-editor-sdk/react-docx-editor", rel: "noopener noreferrer" }, "React DOCX Editor"),
                " page."))));
};
exports.default = ColorPickerCustomization;
