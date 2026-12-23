import * as React from 'react';
import {
  DocumentEditorContainerComponent,
  Inject,
  Ribbon,
  Toolbar
} from '@syncfusion/ej2-react-documenteditor';
import './default.component.css';
import { DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';
import { createSpinner, showSpinner, hideSpinner } from '@syncfusion/ej2-popups';
import { CheckBoxComponent } from '@syncfusion/ej2-react-buttons';
import { TitleBar } from './title-bar';
import { englishSfdt, spanishSfdt } from './data';


const hostUrl =
  'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/';

const languageData = [
  { text: 'English', value: 1033 },
  { text: 'Spanish', value: 1034 },
];

class SpellCheck extends React.Component<{}, {}> {
  private container: DocumentEditorContainerComponent | null = null;
  private languageRef = React.createRef<DropDownListComponent>();
  private removeUnderlineRef = React.createRef<CheckBoxComponent>();
  private suggestionRef = React.createRef<CheckBoxComponent>();
  private enableSpellRef = React.createRef<CheckBoxComponent>();
  public titleBar: TitleBar;
  public rendereComplete(): void {
    this.container.documentEditor.pageOutline = '#E0E0E0';
    this.container.documentEditor.acceptTab = true;
    this.container.documentEditor.resize();
    this.titleBar = new TitleBar(document.getElementById('documenteditor_titlebar'), this.container.documentEditor, true);
    this.titleBar.showButtons(false);
  }

  private onCreated = () => {
    const container = this.container;
    if (!container) return;
    const spellChecker = (container.documentEditor as any).spellChecker as any;
    let languageID = 1033;
    spellChecker.languageID = languageID;
    spellChecker.removeUnderline = false;
    spellChecker.allowSpellCheckAndSuggestion = true;
    container.documentEditor.open(JSON.stringify(englishSfdt));
    this.container.documentEditor.documentName = 'Spell Checking';
    this.titleBar.updateDocumentTitle();
    this.container.documentChange = (): void => {
      this.titleBar.updateDocumentTitle();
      this.container.documentEditor.documentEditorSettings.showRuler = true;
      this.container.documentEditor.focusIn();
    };
    if (this.enableSpellRef.current) {
      const enabled = spellChecker.enableSpellCheck;
      this.enableSpellRef.current.checked = enabled;
      if (this.suggestionRef.current) this.suggestionRef.current.disabled = !enabled;
      if (this.removeUnderlineRef.current) this.removeUnderlineRef.current.disabled = !enabled;
    }
  };

  private onSelectionChange = (): void => {
    const container = this.container;
    if (container.documentEditor.spellChecker.enableSpellCheck !== this.enableSpellRef.current.checked) {
      this.enableSpellRef.current.checked = container.documentEditor.spellChecker.enableSpellCheck;
      this.suggestionRef.current.disabled =
      this.removeUnderlineRef.current.disabled =
        !this.enableSpellRef.current.checked;
      }
      if (container.documentEditor.spellChecker.removeUnderline === this.removeUnderlineRef.current.checked) {
        this.removeUnderlineRef.current.checked = !container.documentEditor.spellChecker.removeUnderline;
      }
  }

  private onLanguageSelect = (e: any) => {
    const container = this.container;
    const val = parseInt((e.itemData && e.itemData.value) || e.value, 10);
    container.documentEditor.spellChecker.languageID = val;
    let langData: string;
    if (container.documentEditor.spellChecker.languageID === 1033) {
      langData = JSON.stringify(englishSfdt);
    } else {
      langData = JSON.stringify(spanishSfdt);
    }
    container.documentEditor.open(langData);
  };

  private onRemoveUnderlineChange = (e: any) => {
    const container = this.container;
    container.documentEditor.spellChecker.removeUnderline = !e.checked;
  };

  private onSuggestionChange = (e: any) => {
    const container = this.container;
    container.documentEditor.spellChecker.allowSpellCheckAndSuggestion = e.checked;
  };

  private onEnableSpellChange = (e: any) => {
    const container = this.container;
    container.documentEditor.spellChecker.enableSpellCheck = e.checked;
    if (this.suggestionRef.current) this.suggestionRef.current.disabled = !e.checked;
    if (this.removeUnderlineRef.current) this.removeUnderlineRef.current.disabled = !e.checked;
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
    return (
      <div className='control-pane'>
        <div className='row'>
          <div className="col-lg-10 control-section" id="target">
            <div id="documenteditor_titlebar" className="e-de-ctn-title"></div>
            <div id="container" style={{"display":"block", "height": "calc(100vh - 230px)"}}>
              <DocumentEditorContainerComponent
                id="container"
                ref={(scope) => {
                  this.container = scope;
                }}
                serviceUrl={hostUrl}
                enableSpellCheck={true}
                enableToolbar={true}
                toolbarMode={'Ribbon'}
                height={'100%'}
                created={this.onCreated}
                selectionChange={this.onSelectionChange}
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
              >
                <Inject services={[Toolbar, Ribbon]} />
              </DocumentEditorContainerComponent>
            </div>
          </div>

          <div className="col-lg-2 property-section">
            <div className="property-panel-header">
              <b>Spell checker settings</b>
            </div>

            <div className="content-wrapper">
              <DropDownListComponent
                id="languageDropdown"
                dataSource={languageData}
                fields={{ text: 'text', value: 'value' }}
                value={languageData[0].value}
                placeholder="Select language"
                select={this.onLanguageSelect}
                ref={this.languageRef}
              />
            </div><br/>

            <div className="content-wrapper">
              <CheckBoxComponent
                id="checkbox1"
                label="Enable Spelling"
                ref={this.enableSpellRef}
                change={this.onEnableSpellChange}
              />
            </div><br/>

            <div className="content-wrapper">
              <CheckBoxComponent
                id="checkbox2"
                label="Show Underline"
                checked={true}
                ref={this.removeUnderlineRef}
                change={this.onRemoveUnderlineChange}
              />
            </div><br/>

            <div className="content-wrapper">
              <CheckBoxComponent
                id="checkbox3"
                label="Show Suggestions"
                checked={true}
                ref={this.suggestionRef}
                change={this.onSuggestionChange}
              />
            </div><br/>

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
      </div>
    );
  }
}

export default SpellCheck;
