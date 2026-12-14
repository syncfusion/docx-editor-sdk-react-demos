import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { SampleBase } from '../common/sample-base';
import { createSpinner, showSpinner, hideSpinner } from '@syncfusion/ej2-popups';
import { DocumentEditorContainerComponent, Toolbar, ContentControlInfo } from '@syncfusion/ej2-react-documenteditor';
import { TitleBar } from './title-bar';
import { TextBoxComponent } from '@syncfusion/ej2-react-inputs';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { isNullOrUndefined } from '@syncfusion/ej2-base';
import { bindUi } from './data';
import './default.component.css';
DocumentEditorContainerComponent.Inject(Toolbar);
// tslint:disable:max-line-length
export class BindUIToDocument extends SampleBase<{}, {}> {
    private placeHolderPrefix = 'placeHolder_';
    private hostUrl: string = 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/';
    public container: DocumentEditorContainerComponent;
    public titleBar: TitleBar;
    public settings ={showRuler: true};
    public onWrapText =(text) => {
        let content = '';
        let index = text.lastIndexOf(' ');
        content = text.slice(0, index);
        text.slice(index);
        content += '<div class="e-de-text-wrap">' + text.slice(index) + '</div>';
        return content;
    }
    public toolbarOptions: any = [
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

    public nameBox : any;
    public dateBox : any;
    public addressBox : any;
    public phoneBox : any;
    public emailBox : any;

    public rendereComplete(): void {
        this.container.showPropertiesPane = false;
        // this.container.documentEditor.pageOutline = '#E0E0E0';
        // this.container.documentEditor.acceptTab = true;
        this.container.documentEditor.resize();
        this.titleBar = new TitleBar(document.getElementById('documenteditor_titlebar'), this.container.documentEditor, true);
        // Initialize DOM elements after render is complete
        this.nameBox = document.getElementById('firstName');
        this.dateBox = document.getElementById('birthDate');
        this.addressBox = document.getElementById('address');
        this.phoneBox = document.getElementById('phone');
        this.emailBox = document.getElementById('email');
        this.onLoadDefault();
    };

    private bindToFormBtnClick () {
        this.bindToForm(false);
    }

    private bindToForm(isUpdateFocus: boolean) {
        let contentControlInfos = this.container.documentEditor.exportContentControlData();
        if (contentControlInfos.length > 0) {
            for (let i = 0; i < contentControlInfos.length; i++) {
                if (!isNullOrUndefined(contentControlInfos[i].title) && contentControlInfos[i].title.indexOf('Name') > -1) {
                    this.nameBox.value = contentControlInfos[i].value;
                }
                if (!isNullOrUndefined(contentControlInfos[i].title) && contentControlInfos[i].title.indexOf('DOB') > -1) {
                    this.dateBox.value = contentControlInfos[i].value;
                }
                if (!isNullOrUndefined(contentControlInfos[i].title) && contentControlInfos[i].title.indexOf('Address') > -1) {
                    this.addressBox.value = contentControlInfos[i].value;
                }
                if (!isNullOrUndefined(contentControlInfos[i].title) && contentControlInfos[i].title.indexOf('Phone') > -1) {
                    this.phoneBox.value = contentControlInfos[i].value;
                }
                if (!isNullOrUndefined(contentControlInfos[i].title) && contentControlInfos[i].title.indexOf('Email') > -1) {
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
    private bindToDocument () {
        let bookmarkobj = {};
        const data : any = [];
        bookmarkobj['Name'] = this.nameBox.value;
        bookmarkobj['DOB'] = this.dateBox.value
        bookmarkobj['Address'] = this.addressBox.value
        bookmarkobj['Phone'] = this.phoneBox.value
        bookmarkobj['Email'] = this.emailBox.value
        if (!isNullOrUndefined(bookmarkobj['Name'])) {
            const contentControlData = { title: this.placeHolderPrefix + 'Name', tag: '', value: bookmarkobj['Name'], canDelete: false, canEdit: false, type: 'RichText' };
            data.push(contentControlData);
        }
        if (!isNullOrUndefined(bookmarkobj['DOB'])) {
            const contentControlData = { title: this.placeHolderPrefix + 'DOB', tag: '', value: bookmarkobj['DOB'], canDelete: false, canEdit: false, type: 'Date' };
            data.push(contentControlData);
        }
        if (!isNullOrUndefined(bookmarkobj['Address'])) {
            const contentControlData = { title: this.placeHolderPrefix + 'Address', tag: '', value: bookmarkobj['Address'], canDelete: false, canEdit: false, type: 'RichText' };
            data.push(contentControlData);
        }
        if (!isNullOrUndefined(bookmarkobj['Phone'])) {
            const contentControlData = { title: this.placeHolderPrefix + 'Phone', tag: '', value: bookmarkobj['Phone'], canDelete: false, canEdit: false, type: 'RichText' };
            data.push(contentControlData);
        }
        if (!isNullOrUndefined(bookmarkobj['Email'])) {
            const contentControlData = { title: this.placeHolderPrefix + 'Email', tag: '', value: bookmarkobj['Email'], canDelete: false, canEdit: false, type: 'RichText' };
            data.push(contentControlData);
        }
        this.container.documentEditor.importContentControlData(data);
    };

    fileMenuItemClick = (args): void => {
        if (args.item.id) {
            let value: string = args.item.id;
            let sampleName: string = this.container.documentEditor.documentName === '' ? 'sample' : this.container.documentEditor.documentName;

            switch (value) {
                case 'docx':
                    this.container.documentEditor.save(sampleName, 'Docx');
                    break;
                case 'sfdt':
                    this.container.documentEditor.save(sampleName, 'Sfdt');
                    break;
                case 'text':
                    this.container.documentEditor.save(sampleName, 'Txt');
                    break;
                case 'dotx':
                    this.container.documentEditor.save(sampleName, 'Dotx');
                    break;
                case 'pdf':
                    this.formatSave('Pdf');
                    break;
                case 'html':
                    this.formatSave('Html');
                    break;
                case 'odt':
                    this.formatSave('Odt');
                    break;
                case 'md':
                    this.formatSave('Md');
                    break;
                case 'rtf':
                    this.formatSave('Rtf');
                    break;
                case 'wordml':
                    this.formatSave('Xml');
                    break;
            }
        }
    }

    formatSave = (type: string): void => {
        createSpinner({
            target: document.getElementById('container')
        });
        showSpinner(document.getElementById('container'));
        let format: string = type;
        let url = this.container.documentEditor.serviceUrl + 'Export';
        let http = new XMLHttpRequest();
        http.open('POST', url);
        http.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
        http.responseType = 'blob';

        let sfdt = {
            Content: this.container.documentEditor.serialize(),
            Filename: this.container.documentEditor.documentName,
            Format: '.' + format,
        };

        http.onload = (): void => {
            if (http.status === 200) {
                let responseData = http.response;
                let blobUrl = URL.createObjectURL(responseData);
                let downloadLink = document.createElement('a');
                downloadLink.href = blobUrl;
                downloadLink.download = this.container.documentEditor.documentName + '.' + format.toLowerCase();
                document.body.appendChild(downloadLink);
                hideSpinner(document.getElementById('container'));
                downloadLink.click();
                document.body.removeChild(downloadLink);
                URL.revokeObjectURL(blobUrl);
            } else {
                console.error('Request failed with status:', http.status);
                hideSpinner(document.getElementById('container'));
            }
        };

        http.send(JSON.stringify(sfdt));
    }

    render() {
        return (<div className='control-pane'>
            <div className="col-lg-9 control-section">
                <div id='documenteditor_titlebar' className="e-de-ctn-title"></div>
                <div id="documenteditor_container_body" style={{"display":"block", "height": "calc(100vh - 230px)"}}>
                    <DocumentEditorContainerComponent id="container" ref={(scope) => { this.container = scope; }} style={{ 'display': 'block' }}
                       height={'100%'} serviceUrl={this.hostUrl} enableToolbar={true} toolbarItems={this.toolbarOptions}
                       locale='en-US' documentEditorSettings={this.settings} 
                       fileMenuItems={['New', 'Open', {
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
                        }, 'Print']}
                        fileMenuItemClick={this.fileMenuItemClick}
                        />
                </div>
            </div>
            <div className="col-lg-3 property-section">
                <div className="content-wrapper sb-content-tab-header">
                <div className="property-panel-header">Form UI</div>
                    <div>
                        <TextBoxComponent id = "firstName" placeholder = "Name" floatLabelType = "Auto" />
                    </div>
                    <div style={{marginTop: '20px',marginBottom: '0px'}}>
                        <TextBoxComponent id = "birthDate" placeholder = "Date[DD/MM/YYYY]" floatLabelType = "Auto" />
                    </div>
                    <div style={{marginTop: '20px',marginBottom: '0px'}}>
                        <TextBoxComponent  id = "address" placeholder = "Address" floatLabelType = "Auto" />
                    </div>
                    <div style={{marginTop: '20px',marginBottom: '0px'}}>
                        <TextBoxComponent  id = "phone" placeholder = "Phone" floatLabelType = "Auto" />
                    </div>
                    <div style={{marginTop: '20px',marginBottom: '20px'}}>
                        <TextBoxComponent  id = "email" placeholder = "Email" floatLabelType = "Auto" />
                    </div>
                </div>
                <div className="content-wrapper">
                        <div style={{marginTop: '20px',marginRight: '10px', marginBottom: '10px',marginLeft: '0px'}} >
                            <ButtonComponent  id="BindToDocument" cssClass='e-bind-btn' onClick={this.bindToDocument.bind(this)}>
                                Bind Form UI Data To Document
                            </ButtonComponent>
                        </div>
                        <div style={{marginTop: '10px', marginBottom: '0px'}} >
                            <ButtonComponent  id="BindToForm" cssClass='e-bind-btn' onClick={this.bindToFormBtnClick.bind(this)}>
                                Bind Document Data To Form UI
                            </ButtonComponent>
                        </div>
                    </div>
            </div>
            <div id="defaultDialog"></div>
            <div id="action-description">
                <p>This example showcases how to retrieve content control data from a document and subsequently import data into it.</p>
            </div>
            <div id="description">
                <p>Content controls are individual controls that users can add and customize for use in templates, forms, and documents.</p>
                <p><strong>Key Features</strong></p>
                <ul>
                    <li>Rich Text: Format and manage rich text with ease, allowing for bold, italic, and underlined text, among
                        other formatting options. This control provides a rich editing experience, making your documents more
                        dynamic and visually appealing.</li>
                    <li>Plain Text: Insert and edit plain text effortlessly, ensuring a clean and straightforward document layout.
                        Ideal for simple text entries without the need for complex formatting.</li>
                    <li>Dropdown List: Create and customize dropdown menus to streamline user input and enhance form functionality.
                        This control simplifies data entry by providing predefined options for users to choose from.</li>
                    <li>Combobox: Combine text input and dropdown options to offer flexible user interaction. Users can either
                        select from a list of predefined choices or enter their own text, increasing versatility.</li>
                    <li>Date Picker: Select and insert dates with an intuitive picker, reducing the chances of formatting errors.
                        This control makes date entry quick and consistent across your documents.</li>
                    <li>Check Box: Add check boxes for easy task tracking and selection, perfect for creating lists and forms. Users
                        can quickly mark items as completed, improving document interactivity.</li>
                    <li>Image: Insert and manage images seamlessly, enhancing the visual appeal of your documents. This control
                        supports various image formats and allows for easy resizing and positioning.</li>
                </ul>

                <p><strong>Documentation Links</strong></p>
                <ul>
                <li><p style={{ "display": "block" }}>
                    <a target="_blank" href="https://help.syncfusion.com/document-processing/word/word-processor/react/content-control" rel="noopener noreferrer">
                    Content Controls in React DOCX Editor</a></p>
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

    onLoadDefault = (): void => {
        this.container.documentEditor.open(JSON.stringify(bindUi));
        this.container.documentEditor.documentName = 'Bind Content Control Data';
        this.titleBar.updateDocumentTitle();
        this.container.documentChange = (): void => {
            this.titleBar.updateDocumentTitle();
            this.bindToForm(false);
            this.container.documentEditor.focusIn();
        };
        this.bindToForm(true);
    }
}
