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
exports.MailMerge = void 0;
var React = require("react");
var sample_base_1 = require("../common/sample-base");
var ej2_react_documenteditor_1 = require("@syncfusion/ej2-react-documenteditor");
var title_bar_1 = require("./title-bar");
require("./default.component.css");
var data_1 = require("./data");
var ej2_react_popups_1 = require("@syncfusion/ej2-react-popups");
var ej2_react_lists_1 = require("@syncfusion/ej2-react-lists");
ej2_react_documenteditor_1.DocumentEditorContainerComponent.Inject(ej2_react_documenteditor_1.Toolbar);
// tslint:disable:max-line-length
var MailMerge = /** @class */ (function (_super) {
    __extends(MailMerge, _super);
    function MailMerge() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.hostUrl = 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/';
        _this.toolbarOptions = ['New', 'Open', 'Separator', 'Undo',
            'Redo',
            'Separator',
            {
                prefixIcon: 'sf-icon-InsertMergeField',
                tooltipText: 'Insert Field',
                text: _this.onWrapText('Insert Field'),
                id: 'InsertField'
            },
            {
                prefixIcon: 'sf-icon-FinishMerge',
                tooltipText: 'Merge Document',
                text: _this.onWrapText('Merge Document'),
                id: 'MergeDocument'
            },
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
            'RestrictEditing',
            'Separator',
            'FormFields',
            'UpdateFields'
        ];
        _this.insertFieldDialogObj = new ej2_react_popups_1.Dialog({
            header: 'Merge Field',
            content: '<div class="dialogContent">'
                // tslint:disable-next-line:max-line-length
                + '<label class="e-insert-field-label">Name:</label></br><input type="text" id="field_text" class="e-input" placeholder="Type a field to insert eg. FirstName">'
                + '</div>',
            showCloseIcon: true,
            isModal: true,
            width: 'auto',
            height: 'auto',
            close: _this.closeFieldDialog,
            buttons: [
                {
                    'click': function () {
                        var fieldNameTextBox = document.getElementById('field_text');
                        var fieldName = fieldNameTextBox.value;
                        if (fieldName !== '') {
                            _this.container.documentEditor.editor.insertField('MERGEFIELD ' + fieldName + ' \\* MERGEFORMAT');
                        }
                        _this.insertFieldDialogObj.hide();
                        _this.container.documentEditor.focusIn();
                    },
                    buttonModel: {
                        content: 'Ok',
                        cssClass: 'e-flat',
                        isPrimary: true,
                    },
                },
                {
                    'click': function () {
                        _this.insertFieldDialogObj.hide();
                        _this.container.documentEditor.focusIn();
                    },
                    buttonModel: {
                        content: 'Cancel',
                        cssClass: 'e-flat',
                    },
                },
            ],
        });
        _this.onLoadDefault = function () {
            _this.container.documentEditor.open(JSON.stringify(data_1.mailmerge));
            _this.container.documentEditor.documentName = 'Mail Merge';
            var item = _this.toolbarOptions;
            _this.container.toolbarItems = item;
            _this.titleBar.updateDocumentTitle();
            _this.container.documentEditor.documentEditorSettings.showRuler = true;
            _this.container.documentChange = function () {
                _this.titleBar.updateDocumentTitle();
                _this.container.documentEditor.focusIn();
            };
            document.getElementById('listview').addEventListener('dragstart', function (event) {
                event.dataTransfer.setData('Text', event.target.innerText);
                event.target.classList.add('de-drag-target');
            });
            // Prevent default drag over for document editor element
            document.getElementById('container').addEventListener('dragover', function (event) {
                event.preventDefault();
            });
            // Drop Event for document editor element
            document.getElementById('container').addEventListener('drop', function (e) {
                var text = e.dataTransfer.getData('Text');
                _this.container.documentEditor.selection.select({ x: e.offsetX, y: e.offsetY, extend: false });
                _this.insertField(text);
            });
            document.addEventListener('dragend', function (event) {
                if (event.target.classList.contains('de-drag-target')) {
                    event.target.classList.remove('de-drag-target');
                }
            });
            _this.Data = [
                {
                    text: 'ProductName',
                    category: 'Drag or click the field to insert.',
                    htmlAttributes: { draggable: true }
                },
                {
                    text: 'ShipName',
                    category: 'Drag or click the field to insert.',
                    htmlAttributes: { draggable: true }
                },
                {
                    text: 'CustomerID',
                    category: 'Drag or click the field to insert.',
                    htmlAttributes: { draggable: true }
                },
                {
                    text: 'Quantity',
                    category: 'Drag or click the field to insert.',
                    htmlAttributes: { draggable: true }
                },
                {
                    text: 'UnitPrice',
                    category: 'Drag or click the field to insert.',
                    htmlAttributes: { draggable: true }
                },
                {
                    text: 'Discount',
                    category: 'Drag or click the field to insert.',
                    htmlAttributes: { draggable: true }
                },
                {
                    text: 'ShipAddress',
                    category: 'Drag or click the field to insert.',
                    htmlAttributes: { draggable: true }
                },
                {
                    text: 'ShipCity',
                    category: 'Drag or click the field to insert.',
                    htmlAttributes: { draggable: true }
                },
                {
                    text: 'ShipCountry',
                    category: 'Drag or click the field to insert.',
                    htmlAttributes: { draggable: true }
                },
                {
                    text: 'OrderId',
                    category: 'Drag or click the field to insert.',
                    htmlAttributes: { draggable: true }
                },
                {
                    text: 'OrderDate',
                    category: 'Drag or click the field to insert.',
                    htmlAttributes: { draggable: true }
                }
            ];
            //this.field = {tooltip:'category',htmlAttributes: { draggable: true }};
            var listDivElement = document.getElementById('listview');
            var listView = new ej2_react_lists_1.ListView({
                dataSource: _this.Data,
                fields: { tooltip: 'category' },
                select: onSelect.bind(_this)
            });
            listView.appendTo(listDivElement);
            function onSelect(args) {
                var fieldName = args.text;
                listView.selectItem(undefined);
                this.insertField(fieldName);
            }
            _this.container.toolbarClick = function (args) {
                switch (args.item.id) {
                    case 'MergeDocument':
                        _this.mergeDocument();
                        break;
                    case 'InsertField':
                        _this.showInsertFielddialog(_this.container);
                        break;
                }
            };
        };
        return _this;
    }
    MailMerge.prototype.mergeDocument = function () {
        var _this = this;
        this.container.documentEditor.saveAsBlob('Docx').then(function (blob) {
            var exportedDocumment = blob;
            var fileReader = new FileReader();
            fileReader.onload = function () {
                var base64String = fileReader.result;
                var responseData = {
                    fileName: _this.container.documentEditor.documentName + '.docx',
                    documentData: base64String
                };
                // let waitingPopUp:HTMLElement = document.getElementById('waiting-popup');
                // let inActiveDiv:HTMLElement = document.getElementById('popup-overlay');
                _this.showHideWaitingIndicator(true);
                var baseUrl = 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/MailMerge';
                var httpRequest = new XMLHttpRequest();
                httpRequest.open('POST', baseUrl, true);
                httpRequest.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
                httpRequest.onreadystatechange = function () {
                    if (httpRequest.readyState === 4) {
                        if (httpRequest.status === 200 || httpRequest.status === 304) {
                            _this.container.documentEditor.open(httpRequest.responseText);
                        }
                        else {
                            // Failed to merge document
                            ej2_react_popups_1.DialogUtility.alert({
                                title: 'Information',
                                content: 'failure to merge document',
                                showCloseIcon: true,
                                closeOnEscape: true,
                            });
                        }
                        _this.showHideWaitingIndicator(false);
                    }
                };
                httpRequest.send(JSON.stringify((responseData)));
            };
            fileReader.readAsDataURL(blob);
        });
    };
    MailMerge.prototype.showHideWaitingIndicator = function (show) {
        var waitingPopUp = document.getElementById('waiting-popup');
        var inActiveDiv = document.getElementById('popup-overlay');
        inActiveDiv.style.display = show ? 'block' : 'none';
        waitingPopUp.style.display = show ? 'block' : 'none';
    };
    MailMerge.prototype.showInsertFielddialog = function (container) {
        var instance = this;
        if (document.getElementById('insert_merge_field') === null || document.getElementById('insert_merge_field') === undefined) {
            var fieldcontainer = document.createElement('div');
            fieldcontainer.id = 'insert_merge_field';
            document.body.appendChild(fieldcontainer);
            this.insertFieldDialogObj.appendTo('#insert_merge_field');
            fieldcontainer.parentElement.style.position = 'fixed';
            fieldcontainer.style.width = 'auto';
            fieldcontainer.style.height = 'auto';
        }
        this.insertFieldDialogObj.close = function () { container.documentEditor.focusIn(); };
        this.insertFieldDialogObj.beforeOpen = function () { container.documentEditor.focusIn(); };
        this.insertFieldDialogObj.show();
        var fieldNameTextBox = document.getElementById('field_text');
        fieldNameTextBox.value = '';
    };
    MailMerge.prototype.closeFieldDialog = function () {
        this.insertFieldDialogObj.hide();
        this.container.documentEditor.focusIn();
    };
    MailMerge.prototype.insertField = function (fieldName) {
        var fileName = fieldName.replace(/\n/g, '').replace(/\r/g, '').replace(/\r\n/g, '');
        var fieldCode = 'MERGEFIELD  ' + fileName + '  \\* MERGEFORMAT ';
        this.container.documentEditor.editor.insertField(fieldCode, '«' + fieldName + '»');
        this.container.documentEditor.focusIn();
    };
    MailMerge.prototype.onWrapText = function (text) {
        var content = '';
        var index = text.lastIndexOf(' ');
        content = text.slice(0, index);
        text.slice(index);
        content += '<div class="e-de-text-wrap">' + text.slice(index) + '</div>';
        return content;
    };
    /*
    onSelect(args: SelectEventArgs) {
        let fieldName: any = args.text;
       //this.listview.selectItem(undefined);
        this.insertField(fieldName);
    } */
    MailMerge.prototype.rendereComplete = function () {
        this.container.documentEditor.pageOutline = '#E0E0E0';
        this.container.documentEditor.acceptTab = true;
        this.container.documentEditor.resize();
        this.titleBar = new title_bar_1.TitleBar(document.getElementById('documenteditor_titlebar'), this.container.documentEditor, true);
        this.onLoadDefault();
    };
    MailMerge.prototype.render = function () {
        var _this = this;
        return (React.createElement("div", { className: 'control-pane' },
            React.createElement("div", { className: 'control-section' },
                React.createElement("div", { id: 'documenteditor_titlebar', className: "e-de-ctn-title" }),
                React.createElement("div", { className: "col-lg-2 control-section", style: { 'paddingRight': 'inherit', 'paddingTop': '0px', 'paddingLeft': '5px', 'height': "calc(100vh - 230px)" } },
                    React.createElement("h5", null,
                        React.createElement("label", { style: { 'display': 'block', 'margin': '1px', 'paddingTop': '5px' } }, "Select Field to Insert")),
                    React.createElement("div", { id: 'listview' })),
                React.createElement("div", { className: "col-lg-10 control-section", style: { "display": "block", "height": "calc(100vh - 230px)" } },
                    React.createElement(ej2_react_documenteditor_1.DocumentEditorContainerComponent, { id: "container", ref: function (scope) { _this.container = scope; }, style: { 'display': 'block' }, height: '100%', serviceUrl: this.hostUrl, enableToolbar: true, locale: 'en-US' }))),
            React.createElement("div", { className: "overlay", id: "popup-overlay" }),
            React.createElement("div", { id: 'waiting-popup' },
                React.createElement("svg", { className: "circular", height: "40", width: "40" },
                    React.createElement("circle", { className: "circle-path", cx: "25", cy: "25", r: "20", fill: "none", strokeWidth: "6", strokeMiterlimit: "10" }))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This example demonstrates the mail merge operation in DocumentEditor. Use the \"Merge Document\" toolbar button to perform the mail merge operation.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "Mail merge feature in the DocumentEditor."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null, "Fields can be inserted using API."),
                    React.createElement("li", null, "Document generated is mail merged by Syncfusion DocIO on the server-side."),
                    React.createElement("li", null, "Merged document is opened in the DocumentEditor.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("p", { style: { "display": "block" } },
                            React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/word/word-processor/react/fields#adding-fields", rel: "noopener noreferrer" }, "Adding Merge Fields in React DOCX Editor"))),
                    React.createElement("li", null,
                        React.createElement("p", { style: { "display": "block" } },
                            React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/document-editor/index-default", rel: "noopener noreferrer" }, "API Reference")))),
                React.createElement("p", { style: { "display": "block" } },
                    "Looking for the full React DOCX Editor overview, features, pricing, and documentation? Visit the ",
                    " ",
                    React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/docx-editor-sdk/react-docx-editor", rel: "noopener noreferrer" }, "React DOCX Editor"),
                    " page."))));
    };
    return MailMerge;
}(sample_base_1.SampleBase));
exports.MailMerge = MailMerge;
