import 'react-dom';
import * as React from 'react';
import { SampleBase } from '../common/sample-base';
import { DocumentEditorContainerComponent, Toolbar } from '@syncfusion/ej2-react-documenteditor';
import { TitleBar } from './title-bar';
import './default.component.css';
import { mailmerge } from './data';
import { DialogUtility, Dialog } from '@syncfusion/ej2-react-popups';
import '@syncfusion/ej2-react-grids';
import '@syncfusion/ej2-react-navigations';
import { ListView } from '@syncfusion/ej2-react-lists';
DocumentEditorContainerComponent.Inject(Toolbar);
// tslint:disable:max-line-length
export class MailMerge extends SampleBase {
    hostUrl = 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/';
    container;
    titleBar;
    toolbarOptions = ['New', 'Open', 'Separator', 'Undo',
        'Redo',
        'Separator',
        {
            prefixIcon: 'sf-icon-InsertMergeField',
            tooltipText: 'Insert Field',
            text: this.onWrapText('Insert Field'),
            id: 'InsertField'
        },
        {
            prefixIcon: 'sf-icon-FinishMerge',
            tooltipText: 'Merge Document',
            text: this.onWrapText('Merge Document'),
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
    listview;
    field;
    insertFieldDialogObj = new Dialog({
        header: 'Merge Field',
        content: '<div class="dialogContent">'
            // tslint:disable-next-line:max-line-length
            + '<label class="e-insert-field-label">Name:</label></br><input type="text" id="field_text" class="e-input" placeholder="Type a field to insert eg. FirstName">'
            + '</div>',
        showCloseIcon: true,
        isModal: true,
        width: 'auto',
        height: 'auto',
        close: this.closeFieldDialog,
        buttons: [
            {
                'click': () => {
                    let fieldNameTextBox = document.getElementById('field_text');
                    let fieldName = fieldNameTextBox.value;
                    if (fieldName !== '') {
                        this.container.documentEditor.editor.insertField('MERGEFIELD ' + fieldName + ' \\* MERGEFORMAT');
                    }
                    this.insertFieldDialogObj.hide();
                    this.container.documentEditor.focusIn();
                },
                buttonModel: {
                    content: 'Ok',
                    cssClass: 'e-flat',
                    isPrimary: true,
                },
            },
            {
                'click': () => {
                    this.insertFieldDialogObj.hide();
                    this.container.documentEditor.focusIn();
                },
                buttonModel: {
                    content: 'Cancel',
                    cssClass: 'e-flat',
                },
            },
        ],
    });
    Data;
    mergeDocument() {
        this.container.documentEditor.saveAsBlob('Docx').then((blob) => {
            let exportedDocumment = blob;
            let fileReader = new FileReader();
            fileReader.onload = () => {
                let base64String = fileReader.result;
                let responseData = {
                    fileName: this.container.documentEditor.documentName + '.docx',
                    documentData: base64String
                };
                // let waitingPopUp:HTMLElement = document.getElementById('waiting-popup');
                // let inActiveDiv:HTMLElement = document.getElementById('popup-overlay');
                this.showHideWaitingIndicator(true);
                let baseUrl = 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/MailMerge';
                let httpRequest = new XMLHttpRequest();
                httpRequest.open('POST', baseUrl, true);
                httpRequest.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
                httpRequest.onreadystatechange = () => {
                    if (httpRequest.readyState === 4) {
                        if (httpRequest.status === 200 || httpRequest.status === 304) {
                            this.container.documentEditor.open(httpRequest.responseText);
                        }
                        else {
                            // Failed to merge document
                            DialogUtility.alert({
                                title: 'Information',
                                content: 'failure to merge document',
                                showCloseIcon: true,
                                closeOnEscape: true,
                            });
                        }
                        this.showHideWaitingIndicator(false);
                    }
                };
                httpRequest.send(JSON.stringify((responseData)));
            };
            fileReader.readAsDataURL(blob);
        });
    }
    showHideWaitingIndicator(show) {
        let waitingPopUp = document.getElementById('waiting-popup');
        let inActiveDiv = document.getElementById('popup-overlay');
        inActiveDiv.style.display = show ? 'block' : 'none';
        waitingPopUp.style.display = show ? 'block' : 'none';
    }
    showInsertFielddialog(container) {
        let instance = this;
        if (document.getElementById('insert_merge_field') === null || document.getElementById('insert_merge_field') === undefined) {
            let fieldcontainer = document.createElement('div');
            fieldcontainer.id = 'insert_merge_field';
            document.body.appendChild(fieldcontainer);
            this.insertFieldDialogObj.appendTo('#insert_merge_field');
            fieldcontainer.parentElement.style.position = 'fixed';
            fieldcontainer.style.width = 'auto';
            fieldcontainer.style.height = 'auto';
        }
        this.insertFieldDialogObj.close = () => { container.documentEditor.focusIn(); };
        this.insertFieldDialogObj.beforeOpen = () => { container.documentEditor.focusIn(); };
        this.insertFieldDialogObj.show();
        let fieldNameTextBox = document.getElementById('field_text');
        fieldNameTextBox.value = '';
    }
    closeFieldDialog() {
        this.insertFieldDialogObj.hide();
        this.container.documentEditor.focusIn();
    }
    insertField(fieldName) {
        let fileName = fieldName.replace(/\n/g, '').replace(/\r/g, '').replace(/\r\n/g, '');
        let fieldCode = 'MERGEFIELD  ' + fileName + '  \\* MERGEFORMAT ';
        this.container.documentEditor.editor.insertField(fieldCode, '«' + fieldName + '»');
        this.container.documentEditor.focusIn();
    }
    onWrapText(text) {
        let content = '';
        let index = text.lastIndexOf(' ');
        content = text.slice(0, index);
        text.slice(index);
        content += '<div class="e-de-text-wrap">' + text.slice(index) + '</div>';
        return content;
    }
    /*
    onSelect(args: SelectEventArgs) {
        let fieldName: any = args.text;
       //this.listview.selectItem(undefined);
        this.insertField(fieldName);
    } */
    rendereComplete() {
        this.container.documentEditor.pageOutline = '#E0E0E0';
        this.container.documentEditor.acceptTab = true;
        this.container.documentEditor.resize();
        this.titleBar = new TitleBar(document.getElementById('documenteditor_titlebar'), this.container.documentEditor, true);
        this.onLoadDefault();
    }
    render() {
        return (<div className='control-pane'>
            <div className='control-section'>
                <div id='documenteditor_titlebar' className="e-de-ctn-title"></div>
                <div className="col-lg-2 control-section" style={{ 'paddingRight': 'inherit', 'paddingTop': '0px', 'paddingLeft': '5px', 'height': "calc(100vh - 230px)" }}>
                <h5><label style={{ 'display': 'block', 'margin': '1px', 'paddingTop': '5px' }}>Select Field to Insert</label></h5>
                    <div id='listview'></div>
                </div>
                <div className="col-lg-10 control-section" style={{ "display": "block", "height": "calc(100vh - 230px)" }}>
                    <DocumentEditorContainerComponent id="container" ref={(scope) => { this.container = scope; }} style={{ 'display': 'block' }} height={'100%'} serviceUrl={this.hostUrl} enableToolbar={true} locale='en-US'/>
                </div>
            </div>

            <div className="overlay" id="popup-overlay"></div>
            <div id='waiting-popup'>
                <svg className="circular" height="40" width="40">
                    <circle className="circle-path" cx="25" cy="25" r="20" fill="none" strokeWidth="6" strokeMiterlimit="10"/>
                </svg>
            </div>
            <div id="action-description">
                <p>This example demonstrates the mail merge operation in DocumentEditor. Use the "Merge Document" toolbar button to perform the mail merge operation.</p>
            </div>
            <div id="description">
                <p>Mail merge feature in the DocumentEditor.
                </p>
                <p><strong>Key Features</strong></p>
                <ul>
                    <li>Fields can be inserted using API.</li>
                    <li>Document generated is mail merged by Syncfusion DocIO on the server-side.</li>
                    <li>Merged document is opened in the DocumentEditor.</li>
                </ul>

                <p><strong>Documentation Links</strong></p>
                <ul>
                <li><p style={{ "display": "block" }}>
                    <a target="_blank" href="https://help.syncfusion.com/document-processing/word/word-processor/react/fields#adding-fields" rel="noopener noreferrer">
                    Adding Merge Fields in React DOCX Editor</a></p>
                </li>
                <li><p style={{ "display": "block" }}>
                    <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/document-editor/index-default" rel="noopener noreferrer">
                    API Reference</a></p>
                </li>
                </ul>
                <p style={{ "display": "block" }}>Looking for the full React DOCX Editor overview, features, pricing, and documentation? Visit the {" "}
                    <a target="_blank" href="https://www.syncfusion.com/docx-editor-sdk/react-docx-editor" rel="noopener noreferrer">
                     React DOCX Editor</a> page.</p>
            </div>
        </div>);
    }
    onLoadDefault = () => {
        this.container.documentEditor.open(JSON.stringify(mailmerge));
        this.container.documentEditor.documentName = 'Mail Merge';
        let item = this.toolbarOptions;
        this.container.toolbarItems = item;
        this.titleBar.updateDocumentTitle();
        this.container.documentEditor.documentEditorSettings.showRuler = true;
        this.container.documentChange = () => {
            this.titleBar.updateDocumentTitle();
            this.container.documentEditor.focusIn();
        };
        document.getElementById('listview').addEventListener('dragstart', (event) => {
            event.dataTransfer.setData('Text', event.target.innerText);
            event.target.classList.add('de-drag-target');
        });
        // Prevent default drag over for document editor element
        document.getElementById('container').addEventListener('dragover', (event) => {
            event.preventDefault();
        });
        // Drop Event for document editor element
        document.getElementById('container').addEventListener('drop', (e) => {
            let text = e.dataTransfer.getData('Text');
            this.container.documentEditor.selection.select({ x: e.offsetX, y: e.offsetY, extend: false });
            this.insertField(text);
        });
        document.addEventListener('dragend', (event) => {
            if (event.target.classList.contains('de-drag-target')) {
                event.target.classList.remove('de-drag-target');
            }
        });
        this.Data = [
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
        let listDivElement = document.getElementById('listview');
        let listView = new ListView({
            dataSource: this.Data,
            fields: { tooltip: 'category' },
            select: onSelect.bind(this)
        });
        listView.appendTo(listDivElement);
        function onSelect(args) {
            let fieldName = args.text;
            listView.selectItem(undefined);
            this.insertField(fieldName);
        }
        this.container.toolbarClick = (args) => {
            switch (args.item.id) {
                case 'MergeDocument':
                    this.mergeDocument();
                    break;
                case 'InsertField':
                    this.showInsertFielddialog(this.container);
                    break;
            }
        };
    };
}
