import * as React from 'react';
import { useEffect, useRef } from 'react';
import { updateSampleSection } from '../common/sample-base';
import { TitleBar } from './title-bar';
import './default.component.css';
import { DocumentEditorContainerComponent, Inject, Toolbar, Ribbon } from '@syncfusion/ej2-react-documenteditor';
import { englishSfdt, spanishSfdt } from './data';
import { DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';
import { CheckBoxComponent } from '@syncfusion/ej2-react-buttons';
import { createSpinner, showSpinner, hideSpinner } from '@syncfusion/ej2-popups';
const hostUrl = 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/';
const languageData = [
    { text: 'English', value: 1033 },
    { text: 'Spanish', value: 1034 },
];
const SpellCheck = () => {
    const containerRef = useRef(null);
    const languageRef = useRef(null);
    const removeUnderlineRef = useRef(null);
    const suggestionRef = useRef(null);
    const enableSpellRef = useRef(null);
    let titleBar;
    useEffect(() => {
        updateSampleSection();
        rendereComplete();
    }, []);
    const onCreated = () => {
        const container = containerRef.current;
        if (!container)
            return;
        const spellChecker = container.documentEditor.spellChecker;
        let languageID = 1033;
        spellChecker.languageID = languageID;
        spellChecker.removeUnderline = false;
        spellChecker.allowSpellCheckAndSuggestion = true;
        container.documentEditor.open(JSON.stringify(englishSfdt));
        container.documentEditor.documentName = "Spell Checking";
        container.documentEditor.documentEditorSettings.showRuler = true;
        titleBar.updateDocumentTitle();
        container.documentChange = () => {
            titleBar.updateDocumentTitle();
            container.documentEditor.focusIn();
        };
        if (enableSpellRef.current) {
            const enabled = spellChecker.enableSpellCheck;
            enableSpellRef.current.checked = enabled;
            if (suggestionRef.current)
                suggestionRef.current.disabled = !enabled;
            if (removeUnderlineRef.current)
                removeUnderlineRef.current.disabled = !enabled;
        }
    };
    const onSelectionChange = () => {
        const container = containerRef.current;
        if (container.documentEditor.spellChecker.enableSpellCheck !== enableSpellRef.current.checked) {
            enableSpellRef.current.checked = container.documentEditor.spellChecker.enableSpellCheck;
            suggestionRef.current.disabled =
                removeUnderlineRef.current.disabled =
                    !enableSpellRef.current.checked;
        }
        if (container.documentEditor.spellChecker.removeUnderline === removeUnderlineRef.current.checked) {
            removeUnderlineRef.current.checked = !container.documentEditor.spellChecker.removeUnderline;
        }
    };
    const onLanguageSelect = (e) => {
        const container = containerRef.current;
        const val = parseInt((e.itemData && e.itemData.value) || e.value, 10);
        container.documentEditor.spellChecker.languageID = val;
        let langData;
        if (container.documentEditor.spellChecker.languageID === 1033) {
            langData = JSON.stringify(englishSfdt);
        }
        else {
            langData = JSON.stringify(spanishSfdt);
        }
        container.documentEditor.open(langData);
    };
    const onRemoveUnderlineChange = (e) => {
        const container = containerRef.current;
        container.documentEditor.spellChecker.removeUnderline = !e.checked;
    };
    const onSuggestionChange = (e) => {
        const container = containerRef.current;
        container.documentEditor.spellChecker.allowSpellCheckAndSuggestion = e.checked;
    };
    const onEnableSpellChange = (e) => {
        const container = containerRef.current;
        container.documentEditor.spellChecker.enableSpellCheck = e.checked;
        if (suggestionRef.current)
            suggestionRef.current.disabled = !e.checked;
        if (removeUnderlineRef.current)
            removeUnderlineRef.current.disabled = !e.checked;
    };
    const rendereComplete = () => {
        const container = containerRef.current;
        container.documentEditor.pageOutline = "#E0E0E0";
        container.documentEditor.acceptTab = true;
        container.documentEditor.resize();
        titleBar = new TitleBar(document.getElementById("documenteditor_titlebar"), container.documentEditor, true);
        titleBar.showButtons(false);
    };
    const fileMenuItemClick = (args) => {
        if (args.item.id) {
            let value = args.item.id;
            const container = containerRef.current;
            let sampleName = container.documentEditor.documentName === '' ? 'sample' : container.documentEditor.documentName;
            switch (value) {
                case 'docx':
                    container.documentEditor.save(sampleName, 'Docx');
                    break;
                case 'sfdt':
                    container.documentEditor.save(sampleName, 'Sfdt');
                    break;
                case 'text':
                    container.documentEditor.save(sampleName, 'Txt');
                    break;
                case 'dotx':
                    container.documentEditor.save(sampleName, 'Dotx');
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
    const formatSave = (type) => {
        const container = containerRef.current;
        createSpinner({
            target: document.getElementById('container')
        });
        showSpinner(document.getElementById('container'));
        let format = type;
        let url = container.documentEditor.serviceUrl + 'Export';
        let http = new XMLHttpRequest();
        http.open('POST', url);
        http.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
        http.responseType = 'blob';
        let sfdt = {
            Content: container.documentEditor.serialize(),
            Filename: container.documentEditor.documentName,
            Format: '.' + format,
        };
        http.onload = () => {
            if (http.status === 200) {
                let responseData = http.response;
                let blobUrl = URL.createObjectURL(responseData);
                let downloadLink = document.createElement('a');
                downloadLink.href = blobUrl;
                downloadLink.download = container.documentEditor.documentName + '.' + format.toLowerCase();
                document.body.appendChild(downloadLink);
                hideSpinner(document.getElementById('container'));
                downloadLink.click();
                document.body.removeChild(downloadLink);
                URL.revokeObjectURL(blobUrl);
            }
            else {
                console.error('Request failed with status:', http.status);
                hideSpinner(document.getElementById('container'));
            }
        };
        http.send(JSON.stringify(sfdt));
    };
    return (<div className='control-pane'>
      <div className='row'>
        <div className="col-lg-10 control-section" id="target">
          <div id="documenteditor_titlebar" className="e-de-ctn-title"></div>
          <div id="container" style={{ "display": "block", "height": "calc(100vh - 230px)" }}>
            <DocumentEditorContainerComponent id="container" ref={containerRef} serviceUrl={hostUrl} enableSpellCheck={true} enableToolbar={true} toolbarMode={"Ribbon"} height={'100%'} created={onCreated} selectionChange={onSelectionChange} fileMenuItems={['New', 'Open', {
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
            }, 'Print']} fileMenuItemClick={fileMenuItemClick}>
              <Inject services={[Toolbar, Ribbon]}/>
            </DocumentEditorContainerComponent>
          </div>
        </div>

        <div className="col-lg-2 property-section" style={{ "display": "block", "height": "calc(100vh - 230px)" }}>
          <div className="property-panel-header">
            <b>Spell checker settings</b>
          </div>

          <div className="content-wrapper">
            <DropDownListComponent id="languageDropdown" dataSource={languageData} fields={{ text: 'text', value: 'value' }} value={languageData[0].value} placeholder="Select language" select={onLanguageSelect} ref={languageRef}/>
          </div><br />

          <div className="content-wrapper">
            <CheckBoxComponent id="checkbox1" label="Enable Spelling" ref={enableSpellRef} change={onEnableSpellChange}/>
          </div><br />

          <div className="content-wrapper">
            <CheckBoxComponent id="checkbox2" label="Show Underline" checked={true} ref={removeUnderlineRef} change={onRemoveUnderlineChange}/>
          </div><br />

          <div className="content-wrapper">
            <CheckBoxComponent id="checkbox3" label="Show Suggestions" checked={true} ref={suggestionRef} change={onSuggestionChange}/>
          </div><br />

        </div>
      </div>
      <div id="action-description">
          <p>This example demonstrates the built-in spell checking functionality in the Document Editor. You can enable or disable spell checking, configure underline display and suggestion visibility.</p>
      </div>
      <div id="description">
          <p>This example showcases the comprehensive spell‑checking capabilities of the Document Editor, including:
          </p>
          <p><strong>Key Features</strong></p>
          <ul>
            <li>
              Real-time error detection to identify misspelled words as you type.
            </li>
            <li>
              A toggle option to enable or disable spell checking.
            </li>
            <li>
              The ability to show or hide wavy underlines for misspelled words.
            </li>
            <li>
              Options to display or hide spelling suggestions for corrections.
            </li>
          </ul>

          <p><strong>Documentation Links</strong></p>
          <ul>
          <li><p style={{ "display": "block" }}>
              <a target="_blank" href="https://help.syncfusion.com/document-processing/word/word-processor/react/spell-check" rel="noopener noreferrer">
              Spell Check in React DOCX Editor</a></p>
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
};
export default SpellCheck;
