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
exports.BindUIToDocument = void 0;
var React = require("react");
var sample_base_1 = require("../common/sample-base");
var ej2_popups_1 = require("@syncfusion/ej2-popups");
var ej2_react_documenteditor_1 = require("@syncfusion/ej2-react-documenteditor");
var title_bar_1 = require("./title-bar");
var ej2_react_inputs_1 = require("@syncfusion/ej2-react-inputs");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_base_1 = require("@syncfusion/ej2-base");
var data_1 = require("./data");
require("./default.component.css");
ej2_react_documenteditor_1.DocumentEditorContainerComponent.Inject(ej2_react_documenteditor_1.Toolbar);
// tslint:disable:max-line-length
var BindUIToDocument = /** @class */ (function (_super) {
    __extends(BindUIToDocument, _super);
    function BindUIToDocument() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.placeHolderPrefix = 'placeHolder_';
        _this.hostUrl = 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/';
        _this.settings = { showRuler: true };
        _this.onWrapText = function (text) {
            var content = '';
            var index = text.lastIndexOf(' ');
            content = text.slice(0, index);
            text.slice(index);
            content += '<div class="e-de-text-wrap">' + text.slice(index) + '</div>';
            return content;
        };
        _this.toolbarOptions = [
            'New',
            'Open',
            'Separator',
            'Undo',
            'Redo',
            'Separator',
            'ContentControl',
            'Separator',
            'Image',
            'Table',
            'Hyperlink',
            'Bookmark',
            'TableOfContents',
            'Separator',
            'Header',
            'Footer',
            'PageSetup',
            'PageNumber',
            'Break',
            'Separator',
            'Find',
            'Separator',
            'Comments',
            'TrackChanges',
            'Separator',
            'LocalClipboard',
            'Separator',
            'FormFields',
            'UpdateFields',
        ];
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
            _this.container.documentEditor.open(JSON.stringify(data_1.bindUi));
            _this.container.documentEditor.documentName = 'Bind Content Control Data';
            _this.titleBar.updateDocumentTitle();
            _this.container.documentChange = function () {
                _this.titleBar.updateDocumentTitle();
                _this.bindToForm(false);
                _this.container.documentEditor.focusIn();
            };
            _this.bindToForm(true);
        };
        return _this;
    }
    BindUIToDocument.prototype.rendereComplete = function () {
        this.container.showPropertiesPane = false;
        // this.container.documentEditor.pageOutline = '#E0E0E0';
        // this.container.documentEditor.acceptTab = true;
        this.container.documentEditor.resize();
        this.titleBar = new title_bar_1.TitleBar(document.getElementById('documenteditor_titlebar'), this.container.documentEditor, true);
        // Initialize DOM elements after render is complete
        this.nameBox = document.getElementById('firstName');
        this.dateBox = document.getElementById('birthDate');
        this.addressBox = document.getElementById('address');
        this.phoneBox = document.getElementById('phone');
        this.emailBox = document.getElementById('email');
        this.onLoadDefault();
    };
    ;
    BindUIToDocument.prototype.bindToFormBtnClick = function () {
        this.bindToForm(false);
    };
    BindUIToDocument.prototype.bindToForm = function (isUpdateFocus) {
        var contentControlInfos = this.container.documentEditor.exportContentControlData();
        if (contentControlInfos.length > 0) {
            for (var i = 0; i < contentControlInfos.length; i++) {
                if (!(0, ej2_base_1.isNullOrUndefined)(contentControlInfos[i].title) && contentControlInfos[i].title.indexOf('Name') > -1) {
                    this.nameBox.value = contentControlInfos[i].value;
                }
                if (!(0, ej2_base_1.isNullOrUndefined)(contentControlInfos[i].title) && contentControlInfos[i].title.indexOf('DOB') > -1) {
                    this.dateBox.value = contentControlInfos[i].value;
                }
                if (!(0, ej2_base_1.isNullOrUndefined)(contentControlInfos[i].title) && contentControlInfos[i].title.indexOf('Address') > -1) {
                    this.addressBox.value = contentControlInfos[i].value;
                }
                if (!(0, ej2_base_1.isNullOrUndefined)(contentControlInfos[i].title) && contentControlInfos[i].title.indexOf('Phone') > -1) {
                    this.phoneBox.value = contentControlInfos[i].value;
                }
                if (!(0, ej2_base_1.isNullOrUndefined)(contentControlInfos[i].title) && contentControlInfos[i].title.indexOf('Email') > -1) {
                    this.emailBox.value = contentControlInfos[i].value;
                }
            }
        }
        if (isUpdateFocus) {
            if (this.nameBox) {
                this.nameBox.focus();
            }
            if (this.dateBox) {
                this.dateBox.focus();
            }
            if (this.addressBox) {
                this.addressBox.focus();
            }
            if (this.phoneBox) {
                this.phoneBox.focus();
            }
            if (this.emailBox) {
                this.emailBox.focus();
                this.emailBox.blur();
            }
        }
    };
    ;
    BindUIToDocument.prototype.bindToDocument = function () {
        var bookmarkobj = {};
        var data = [];
        bookmarkobj['Name'] = this.nameBox.value;
        bookmarkobj['DOB'] = this.dateBox.value;
        bookmarkobj['Address'] = this.addressBox.value;
        bookmarkobj['Phone'] = this.phoneBox.value;
        bookmarkobj['Email'] = this.emailBox.value;
        if (!(0, ej2_base_1.isNullOrUndefined)(bookmarkobj['Name'])) {
            var contentControlData = { title: this.placeHolderPrefix + 'Name', tag: '', value: bookmarkobj['Name'], canDelete: false, canEdit: false, type: 'RichText' };
            data.push(contentControlData);
        }
        if (!(0, ej2_base_1.isNullOrUndefined)(bookmarkobj['DOB'])) {
            var contentControlData = { title: this.placeHolderPrefix + 'DOB', tag: '', value: bookmarkobj['DOB'], canDelete: false, canEdit: false, type: 'Date' };
            data.push(contentControlData);
        }
        if (!(0, ej2_base_1.isNullOrUndefined)(bookmarkobj['Address'])) {
            var contentControlData = { title: this.placeHolderPrefix + 'Address', tag: '', value: bookmarkobj['Address'], canDelete: false, canEdit: false, type: 'RichText' };
            data.push(contentControlData);
        }
        if (!(0, ej2_base_1.isNullOrUndefined)(bookmarkobj['Phone'])) {
            var contentControlData = { title: this.placeHolderPrefix + 'Phone', tag: '', value: bookmarkobj['Phone'], canDelete: false, canEdit: false, type: 'RichText' };
            data.push(contentControlData);
        }
        if (!(0, ej2_base_1.isNullOrUndefined)(bookmarkobj['Email'])) {
            var contentControlData = { title: this.placeHolderPrefix + 'Email', tag: '', value: bookmarkobj['Email'], canDelete: false, canEdit: false, type: 'RichText' };
            data.push(contentControlData);
        }
        this.container.documentEditor.importContentControlData(data);
    };
    ;
    BindUIToDocument.prototype.render = function () {
        var _this = this;
        return (React.createElement("div", { className: 'control-pane' },
            React.createElement("div", { className: "col-lg-9 control-section" },
                React.createElement("div", { id: 'documenteditor_titlebar', className: "e-de-ctn-title" }),
                React.createElement("div", { id: "documenteditor_container_body", style: { "display": "block", "height": "calc(100vh - 230px)" } },
                    React.createElement(ej2_react_documenteditor_1.DocumentEditorContainerComponent, { id: "container", ref: function (scope) { _this.container = scope; }, style: { 'display': 'block' }, height: '100%', serviceUrl: this.hostUrl, enableToolbar: true, toolbarItems: this.toolbarOptions, locale: 'en-US', documentEditorSettings: this.settings, fileMenuItems: ['New', 'Open', {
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
                React.createElement("div", { className: "content-wrapper sb-content-tab-header" },
                    React.createElement("div", { className: "property-panel-header" }, "Form UI"),
                    React.createElement("div", null,
                        React.createElement(ej2_react_inputs_1.TextBoxComponent, { id: "firstName", placeholder: "Name", floatLabelType: "Auto" })),
                    React.createElement("div", { style: { marginTop: '20px', marginBottom: '0px' } },
                        React.createElement(ej2_react_inputs_1.TextBoxComponent, { id: "birthDate", placeholder: "Date[DD/MM/YYYY]", floatLabelType: "Auto" })),
                    React.createElement("div", { style: { marginTop: '20px', marginBottom: '0px' } },
                        React.createElement(ej2_react_inputs_1.TextBoxComponent, { id: "address", placeholder: "Address", floatLabelType: "Auto" })),
                    React.createElement("div", { style: { marginTop: '20px', marginBottom: '0px' } },
                        React.createElement(ej2_react_inputs_1.TextBoxComponent, { id: "phone", placeholder: "Phone", floatLabelType: "Auto" })),
                    React.createElement("div", { style: { marginTop: '20px', marginBottom: '20px' } },
                        React.createElement(ej2_react_inputs_1.TextBoxComponent, { id: "email", placeholder: "Email", floatLabelType: "Auto" }))),
                React.createElement("div", { className: "content-wrapper" },
                    React.createElement("div", { style: { marginTop: '20px', marginRight: '10px', marginBottom: '10px', marginLeft: '0px' } },
                        React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "BindToDocument", cssClass: 'e-bind-btn', onClick: this.bindToDocument.bind(this) }, "Bind Form UI Data To Document")),
                    React.createElement("div", { style: { marginTop: '10px', marginBottom: '0px' } },
                        React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "BindToForm", cssClass: 'e-bind-btn', onClick: this.bindToFormBtnClick.bind(this) }, "Bind Document Data To Form UI")))),
            React.createElement("div", { id: "defaultDialog" }),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This example showcases how to retrieve content control data from a document and subsequently import data into it.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "Content controls are individual controls that users can add and customize for use in templates, forms, and documents."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null, "Rich Text: Format and manage rich text with ease, allowing for bold, italic, and underlined text, among other formatting options. This control provides a rich editing experience, making your documents more dynamic and visually appealing."),
                    React.createElement("li", null, "Plain Text: Insert and edit plain text effortlessly, ensuring a clean and straightforward document layout. Ideal for simple text entries without the need for complex formatting."),
                    React.createElement("li", null, "Dropdown List: Create and customize dropdown menus to streamline user input and enhance form functionality. This control simplifies data entry by providing predefined options for users to choose from."),
                    React.createElement("li", null, "Combobox: Combine text input and dropdown options to offer flexible user interaction. Users can either select from a list of predefined choices or enter their own text, increasing versatility."),
                    React.createElement("li", null, "Date Picker: Select and insert dates with an intuitive picker, reducing the chances of formatting errors. This control makes date entry quick and consistent across your documents."),
                    React.createElement("li", null, "Check Box: Add check boxes for easy task tracking and selection, perfect for creating lists and forms. Users can quickly mark items as completed, improving document interactivity."),
                    React.createElement("li", null, "Image: Insert and manage images seamlessly, enhancing the visual appeal of your documents. This control supports various image formats and allows for easy resizing and positioning.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("p", { style: { "display": "block" } },
                            React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/word/word-processor/react/content-control", rel: "noopener noreferrer" }, "Content Controls in React DOCX Editor"))),
                    React.createElement("li", null,
                        React.createElement("p", { style: { "display": "block" } },
                            React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/document-editor/index-default", rel: "noopener noreferrer" }, "API Reference")))),
                React.createElement("p", { style: { "display": "block" } },
                    "Looking for the full React DOCX Editor overview, features, pricing, and documentation? Visit the ",
                    " ",
                    React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/docx-editor-sdk/react-docx-editor", rel: "noopener noreferrer" }, "React DOCX Editor"),
                    " page."))));
    };
    return BindUIToDocument;
}(sample_base_1.SampleBase));
exports.BindUIToDocument = BindUIToDocument;
