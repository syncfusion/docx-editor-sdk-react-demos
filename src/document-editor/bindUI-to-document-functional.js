"use strict";
var _this = this;
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
var ej2_react_documenteditor_1 = require("@syncfusion/ej2-react-documenteditor");
var title_bar_1 = require("./title-bar");
var react_1 = require("react");
var sample_base_1 = require("../common/sample-base");
var ej2_react_inputs_1 = require("@syncfusion/ej2-react-inputs");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_base_1 = require("@syncfusion/ej2-base");
var data_1 = require("./data");
require("./default.component.css");
var ej2_popups_1 = require("@syncfusion/ej2-popups");
ej2_react_documenteditor_1.DocumentEditorContainerComponent.Inject(ej2_react_documenteditor_1.Toolbar);
// tslint:disable:max-line-length
var BindUIToDocument = function () {
    (0, react_1.useEffect)(function () {
        (0, sample_base_1.updateSampleSection)();
        rendereComplete();
    }, []);
    var hostUrl = 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/';
    var container = (0, react_1.useRef)(null);
    var titleBar;
    var placeHolderPrefix = 'placeHolder_';
    var settings = { showRuler: true };
    var nameBox = (0, react_1.useRef)(null);
    var dateBox = (0, react_1.useRef)(null);
    var addressBox = (0, react_1.useRef)(null);
    var phoneBox = (0, react_1.useRef)(null);
    var emailBox = (0, react_1.useRef)(null);
    var toolbarOptions = [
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
    var onLoadDefault = function () {
        container.current.documentEditor.open(JSON.stringify(data_1.bindUi));
        container.current.documentEditor.documentName = 'Bind Content Control Data';
        titleBar.updateDocumentTitle();
        container.current.documentChange = function () {
            titleBar.updateDocumentTitle();
            container.current.documentEditor.focusIn();
        };
        bindToForm();
    };
    var rendereComplete = function () {
        container.current.showPropertiesPane = false;
        // this.container.documentEditor.pageOutline = '#E0E0E0';
        // this.container.documentEditor.acceptTab = true;
        container.current.documentEditor.resize();
        titleBar = new title_bar_1.TitleBar(document.getElementById('documenteditor_titlebar'), container.current.documentEditor, true);
        onLoadDefault();
    };
    var bindToDocument = function () {
        var bookmarkobj = {};
        var data = [];
        bookmarkobj['Name'] = nameBox.current.value;
        bookmarkobj['DOB'] = dateBox.current.value;
        bookmarkobj['Address'] = addressBox.current.value;
        bookmarkobj['Phone'] = phoneBox.current.value;
        bookmarkobj['Email'] = emailBox.current.value;
        if (!(0, ej2_base_1.isNullOrUndefined)(bookmarkobj['Name'])) {
            var contentControlData = { title: placeHolderPrefix + 'Name', tag: '', value: bookmarkobj['Name'], canDelete: false, canEdit: false, type: 'RichText' };
            data.push(contentControlData);
        }
        if (!(0, ej2_base_1.isNullOrUndefined)(bookmarkobj['DOB'])) {
            var contentControlData = { title: placeHolderPrefix + 'DOB', tag: '', value: bookmarkobj['DOB'], canDelete: false, canEdit: false, type: 'Date' };
            data.push(contentControlData);
        }
        if (!(0, ej2_base_1.isNullOrUndefined)(bookmarkobj['Address'])) {
            var contentControlData = { title: placeHolderPrefix + 'Address', tag: '', value: bookmarkobj['Address'], canDelete: false, canEdit: false, type: 'RichText' };
            data.push(contentControlData);
        }
        if (!(0, ej2_base_1.isNullOrUndefined)(bookmarkobj['Phone'])) {
            var contentControlData = { title: placeHolderPrefix + 'Phone', tag: '', value: bookmarkobj['Phone'], canDelete: false, canEdit: false, type: 'RichText' };
            data.push(contentControlData);
        }
        if (!(0, ej2_base_1.isNullOrUndefined)(bookmarkobj['Email'])) {
            var contentControlData = { title: placeHolderPrefix + 'Email', tag: '', value: bookmarkobj['Email'], canDelete: false, canEdit: false, type: 'RichText' };
            data.push(contentControlData);
        }
        container.current.documentEditor.importContentControlData(data);
    };
    var bindToForm = function () {
        var contentControlInfos = container.current.documentEditor.exportContentControlData();
        if (contentControlInfos.length > 0) {
            for (var i = 0; i < contentControlInfos.length; i++) {
                if (!(0, ej2_base_1.isNullOrUndefined)(contentControlInfos[i].title) && contentControlInfos[i].title.indexOf('Name') > -1) {
                    nameBox.current.value = contentControlInfos[i].value;
                }
                if (!(0, ej2_base_1.isNullOrUndefined)(contentControlInfos[i].title) && contentControlInfos[i].title.indexOf('DOB') > -1) {
                    dateBox.current.value = contentControlInfos[i].value;
                }
                if (!(0, ej2_base_1.isNullOrUndefined)(contentControlInfos[i].title) && contentControlInfos[i].title.indexOf('Address') > -1) {
                    addressBox.current.value = contentControlInfos[i].value;
                }
                if (!(0, ej2_base_1.isNullOrUndefined)(contentControlInfos[i].title) && contentControlInfos[i].title.indexOf('Phone') > -1) {
                    phoneBox.current.value = contentControlInfos[i].value;
                }
                if (!(0, ej2_base_1.isNullOrUndefined)(contentControlInfos[i].title) && contentControlInfos[i].title.indexOf('Email') > -1) {
                    emailBox.current.value = contentControlInfos[i].value;
                }
            }
        }
    };
    var fileMenuItemClick = function (args) {
        if (args.item.id) {
            var value = args.item.id;
            switch (value) {
                case 'docx':
                    container.current.documentEditor.save('Sample', 'Docx');
                    break;
                case 'sfdt':
                    container.current.documentEditor.save('Sample', 'Sfdt');
                    break;
                case 'text':
                    container.current.documentEditor.save('Sample', 'Txt');
                    break;
                case 'dotx':
                    container.current.documentEditor.save('Sample', 'Dotx');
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
    return (React.createElement("div", { className: 'control-pane' },
        React.createElement("div", { className: "col-lg-9 control-section" },
            React.createElement("div", { id: 'documenteditor_titlebar', className: "e-de-ctn-title" }),
            React.createElement("div", { id: "documenteditor_container_body", style: { "display": "block", "height": "calc(100vh - 230px)" } },
                React.createElement(ej2_react_documenteditor_1.DocumentEditorContainerComponent, { id: "container", ref: container, style: { display: 'block' }, height: '100%', serviceUrl: hostUrl, enableToolbar: true, locale: 'en-US', toolbarItems: toolbarOptions, fileMenuItems: ['New', 'Open', {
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
            React.createElement("div", { className: "content-wrapper sb-content-tab-header" },
                React.createElement("div", { className: "property-panel-header" }, "Form UI"),
                React.createElement("div", null,
                    React.createElement(ej2_react_inputs_1.TextBoxComponent, { id: "firstName", ref: nameBox, placeholder: "Name", floatLabelType: "Auto" })),
                React.createElement("div", { style: { marginTop: '20px', marginBottom: '0px' } },
                    React.createElement(ej2_react_inputs_1.TextBoxComponent, { id: "birthDate", ref: dateBox, placeholder: "Date[DD/MM/YYYY]", floatLabelType: "Auto" })),
                React.createElement("div", { style: { marginTop: '20px', marginBottom: '0px' } },
                    React.createElement(ej2_react_inputs_1.TextBoxComponent, { id: "address", ref: addressBox, placeholder: "Address", floatLabelType: "Auto" })),
                React.createElement("div", { style: { marginTop: '20px', marginBottom: '0px' } },
                    React.createElement(ej2_react_inputs_1.TextBoxComponent, { id: "phone", ref: phoneBox, placeholder: "Phone", floatLabelType: "Auto" })),
                React.createElement("div", { style: { marginTop: '20px', marginBottom: '20px' } },
                    React.createElement(ej2_react_inputs_1.TextBoxComponent, { id: "email", ref: emailBox, placeholder: "Email", floatLabelType: "Auto" }))),
            React.createElement("div", { className: "content-wrapper" },
                React.createElement("div", { style: { marginTop: '20px', marginRight: '10px', marginBottom: '10px', marginLeft: '0px' } },
                    React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "BindToDocument", cssClass: 'e-bind-btn', onClick: bindToDocument.bind(_this) }, "Bind Form UI Data To Document")),
                React.createElement("div", { style: { marginTop: '10px', marginBottom: '0px' } },
                    React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "BindToForm", cssClass: 'e-bind-btn', onClick: bindToForm.bind(_this) }, "Bind Document Data To Form UI")))),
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
exports.default = BindUIToDocument;
