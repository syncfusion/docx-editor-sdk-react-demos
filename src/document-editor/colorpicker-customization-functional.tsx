import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect, useRef } from 'react';
import { updateSampleSection } from '../common/sample-base';
import { DocumentEditorContainerComponent, Toolbar } from '@syncfusion/ej2-react-documenteditor';
import { TitleBar } from './title-bar';
import './default.component.css';
import { defaultDocument } from './data';
import { RadioButtonComponent } from '@syncfusion/ej2-react-buttons';
import { CheckBoxComponent } from '@syncfusion/ej2-react-buttons';
import { ChangeEventArgs } from '@syncfusion/ej2-buttons';
import { createSpinner, showSpinner, hideSpinner } from '@syncfusion/ej2-popups';
DocumentEditorContainerComponent.Inject(Toolbar);
// tslint:disable:max-line-length
const ColorPickerCustomization = () => {
    useEffect(() => {
        updateSampleSection();
        rendereComplete();
    }, [])
    let hostUrl: string =
        "https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/";
    let container = useRef<DocumentEditorContainerComponent>(null);
    let palleteRadio= useRef<RadioButtonComponent>(null);
    let pickerRadio= useRef<RadioButtonComponent>(null);
    let titleBar: TitleBar;
    const onLoadDefault =(): void =>{
        container.current.documentEditor.open(JSON.stringify(defaultDocument));
        container.current.documentEditor.documentName = "Getting Started";
        container.current.documentEditorSettings.showRuler = true;
        container.current.documentEditorSettings.colorPickerSettings= { mode: 'Palette', modeSwitcher: true, showButtons: true };
        titleBar.updateDocumentTitle();
        container.current.documentChange = (): void => {
            titleBar.updateDocumentTitle();
            container.current.documentEditor.focusIn();
        };
    };
    const rendereComplete = (): void => {
        container.current.documentEditor.pageOutline = "#E0E0E0";
        container.current.documentEditor.acceptTab = true;
        container.current.documentEditor.resize();
        titleBar = new TitleBar(
            document.getElementById("documenteditor_titlebar"),
            container.current.documentEditor,
            true
        );
        onLoadDefault();
    };
    const initializePicker=(args: ChangeEventArgs)=>{
        let isPicker = pickerRadio.current.checked;
        if (isPicker) {
            container.current.documentEditorSettings.colorPickerSettings = { mode:'Picker'};
        }
    }
    const initializePalette=(args: ChangeEventArgs)=>{
        let isPalette = palleteRadio.current.checked;
        if (isPalette) {
            container.current.documentEditorSettings.colorPickerSettings = { mode:'Palette'};
        }
    }
    const showButtons=(args: ChangeEventArgs)=>{
        container.current.documentEditorSettings.colorPickerSettings = {showButtons : args.checked  };
    }
    const modeSwitch=(args: ChangeEventArgs)=>{
        container.current.documentEditorSettings.colorPickerSettings = { modeSwitcher: args.checked };
    }

    const fileMenuItemClick = (args): void => {
        if (args.item.id) {
            let value: string = args.item.id;
            let sampleName: string = container.current.documentEditor.documentName === '' ? 'sample' : container.current.documentEditor.documentName;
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
    }

    const formatSave = (type: string): void => {
        createSpinner({
            target: document.getElementById('container')
        });
        showSpinner(document.getElementById('container'));
        let format: string = type;
        let url = container.current.documentEditor.serviceUrl + 'Export';
        let http = new XMLHttpRequest();
        http.open('POST', url);
        http.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
        http.responseType = 'blob';

        let sfdt = {
            Content: container.current.documentEditor.serialize(),
            Filename: container.current.documentEditor.documentName,
            Format: '.' + format,
        };

        http.onload = (): void => {
            if (http.status === 200) {
                let responseData = http.response;
                let blobUrl = URL.createObjectURL(responseData);
                let downloadLink = document.createElement('a');
                downloadLink.href = blobUrl;
                downloadLink.download = container.current.documentEditor.documentName + '.' + format.toLowerCase();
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
    return (
        <div className="control-pane">
            <div>
                <div className="control-section col-lg-9">
                    <div id="documenteditor_titlebar" className="e-de-ctn-title"></div>
                    <div id="documenteditor_container_body" style={{"display":"block", "height": "calc(100vh - 230px)"}}>
                        <DocumentEditorContainerComponent id="container" ref={container} style={{ display: "block" }} height={"100%"} serviceUrl={hostUrl} enableToolbar={true} locale="en-US" fileMenuItems={['New', 'Open', {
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
                        }, 'Print']} fileMenuItemClick={fileMenuItemClick}/>
                    </div>
                </div>
                <div className="col-lg-3 property-section">
                <div style={{ paddingTop: '20px' }}>
                    <b>Color picker settings</b>
                </div>
                <table style={{ marginTop: '20px', marginBottom: '30px' }}>
                    <tbody>
                        <tr>
                            <td style={{ width: '50%', paddingTop: '20px' }}>
                                <div>
                                <RadioButtonComponent label="Picker" name="state" value="Picker" change={initializePicker.bind(this)} ref={pickerRadio}></RadioButtonComponent>
                                </div>
                            </td>
                            <td style={{ width: '50%', paddingTop: '20px' }}>
                                <div>
                                <RadioButtonComponent checked={true} label='Palette' name='state' value='Palette' change={initializePalette.bind(this)} ref={palleteRadio}></RadioButtonComponent>
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td style={{ width: '50%', paddingTop: '20px', paddingRight: '20px' }}>
                                <div>
                                <CheckBoxComponent checked={true} label='Show Buttons' change={showButtons.bind(this)}></CheckBoxComponent>
                                </div>        
                            </td>
                            <td style={{ width: '50%', paddingTop: '20px' }}>
                                <div>
                                <CheckBoxComponent checked={true} label='Mode Switcher' change={modeSwitch.bind(this)}></CheckBoxComponent>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
            <div id="action-description">
            <p>This example explains how to customize the color picker used for font, border color in Document.</p>
            </div>
            <div id="description">
                <p><strong>Key Features</strong></p>
                <p>Color picker's can be customized for the default apperance as Picker or Palette mode for font, border color.
                </p>

                <p><strong>Documentation Links</strong></p>
                <ul>
                <li><p style={{ "display": "block" }}>
                    <a target="_blank" href="https://help.syncfusion.com/document-processing/word/word-processor/react/how-to/customize-color-picker" rel="noopener noreferrer">
                    How to Customize Color Picker in React DOCX Editor</a></p>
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
        </div>
    );
}
export default ColorPickerCustomization;
