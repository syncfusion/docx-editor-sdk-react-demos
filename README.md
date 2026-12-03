# Running this sample

1. `npm install --legacy-peer-deps`
2. `gulp serve` (builds, then serves http://localhost:3000)

Opening `/` redirects to `#/fluent2/document-editor/default`; this comes from the router template in `src/common`.

## Build notes
- `build-assets/` holds the shared sample browser files (index.html, styles, service worker, codemirror css). `copy-assets` copies them to the project root on every build.
- `generate-router` writes `src/common/all-routes.tsx`. `sample-sources` writes the `.jsx` and `-stack.json` files used by the Source tab. These files are generated and git-ignored.
- `webpack.config.js` runs `build-loaders/tab-nested-fix.js` on the ej2-navigations Tab to stop a crash when the tab hosts a Document Editor.

## Known limitations
- The URL hash changes on load (see above); this cannot be removed without editing `src/common`.
- `highlightjs/styles/default.css` and `images/syncfusion-logo.png` are not requested by this build.

---

# React Sample Configuration

## Adding your sample folder
Create  new folder in 'src' location and name the folder as control name for example "grid” it is control name.

_Note: Do not use whitespace at any cause in folder’s name. Use “-” instead of space._

## Adding the sample

Add the sample component tsx file in the sample folder.Below steps are need to be considered on sample creation

 * Sample component must extend the "SampleBase" component class from the path "src/common/sample-base" file.
 * Sample tag  must be enclosed between the "control-section" div.
 * In all samples description is need to be added. Add sample description  within the div tag with id as **description**.

```javascript
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { SampleBase } from '../common/sample-base';
export class Default extends SampleBase<{}, {}> {
  
  render() {
    return (       
      <div className = 'control-pane'>
        <div className='control-section'>
          //sample component tags
        </div>
        <div id="description">
          // sample description
        </div>
      </div>
    )
  }
}

```
Refer the  [sample](https://gitlab.syncfusion.com/essential-studio/development/src/grid/default.tsx ) for example sample component.

Note: Do not use whitespace at any cause in file’s name. Use “-” instead of space.

## Adding property section
To add  the "propertypane”  in the sample use tag `PropertyPane` from "common/property-pane" .Configure your sample properties as like below code snippet.

```
<PropertyPane title='Properties'>
                <table id="property" title="Properties" className='property-panel-table' style={{ width: '100%' }}>
                    <tr>
                        <td style={{ width: '30%' }}>
                            <div className="col-md-4" style={{ paddingTop: "8px" }}>
                                GridLines
                    </div>
                        </td>
                        <td style={{ width: '70%', paddingRight: '10px' }}>
                            <div>
                                <select id="ddl" name="ddl" onChange={this.change.bind(this)} className="form-control" style={{ padding: "6px" }} ref={d => this.dropElement = d}>
                                    <option value="default">Default</option>
                                    <option value="both">Both</option>
                                    <option value="none">None</option>
                                    <option value="horizontal">Horizontal</option>
                                    <option value="vertical">Vertical</option>
                                </select>
                            </div>
                        </td>
                    </tr>
                </table>
            </PropertyPane>

```
Refer the  [PropertyPanesample](https://gitlab.syncfusion.com/essential-studio/development/src/grid/gridlines.tsx ) for propertyPane example.

## Add Routing for your sample

Create the "config.tsx” file inside of your control folder.Configure your "config.tsx file" file as like below code snippet.

```
export const GridSampleOrder:Object = [
    { 'path': 'grid/default', 'component':'Default', 'name': 'Default Functionalities', 'order': '01', 'category': 'Grid' },
    { 'path': 'grid/gridlines', 'component':'GridLines', 'name': 'GridLines', 'order': '01', 'category': 'Grid', hideOnDevice: true }
]

```

**Fields Description:**

 path : Specifies the sample router path. Path must be same as "sampleFolderName/sampleFileName".
 component: Specifies the name of the sample component.
 name: Specifies the sample name to be displayed.
 order: Specifies the order in which sample to be displayed.
 category: Specifies the sample category.

*Note: set **hideOnDevice** as true if you want to hide a sample in devices.*

## Configure Sample List

Add your samples in “samplelist.tsx” located in “/src/common” folder
1.	Import your sampleOrder  array from the component config file.
2.	Add your samples in samplesList as Like below

```
import * as React from 'react';
import { GridSampleOrder } from '../grid/config';

export let samplesList: any = [

    {
        'name': 'Grid', 'category': 'Grids', 'order': '02', 'path': 'grid', 'samples': GridSampleOrder
    }
];
```

## Adding your control dependency

Add your dependency in “package.json” file inside the dependencies.

Note: Here, '\*' Specifies that install the latest published package form the online. '\*' is recommended for Syncfusion packages.

```
"dependencies": {
        "@syncfusion/ej2-react-grids": "*"
},
```
## Run your Sample Browser

To run your sample browser you can use any of the following command.

```
gulp serve
```

# Plunker Guidelines

1.	The required stylesheet file(.css) for each sample should be imported in that sample. Please refer the link given below.

    (Example: https://gitlab.syncfusion.com/essential-studio/ej2-react-samples/blob/development/src/button/default.tsx#L5 )

2.	In import statements in tsx file for a sample, the package subdirectory shouldn’t be mentioned. Please refer the link given below.

    (Example: https://gitlab.syncfusion.com/essential-studio/ej2-react-samples/blob/development/src/tooltip/ajaxcontent.tsx#L4 )

3.	In Base component dom and util are not available in the customer end. So, please don’t use the same.

4.	To add any icon in the samples use base64 font and don’t use any font files like ttf, woff, or svg externally. Please refer the link given below.

    (Example: https://gitlab.syncfusion.com/essential-studio/ej2-react-samples/blob/development/src/toolbar/toolbar.component.css#L3 )

5.	For loading json files in the sample use import statements instead of require. Please refer the link given below.

    (Example: https://gitlab.syncfusion.com/essential-studio/ej2-react-samples/blob/development/src/numerictextbox/internationalization.tsx#L11 )

6.	If a New Component is added to React Sample Browser it’s package dependency should be added to the config in src/common/plnk-template/systemjs.config.js file

    (Example: https://gitlab.syncfusion.com/essential-studio/ej2-react-samples/blob/development/src/common/plnk-template/systemjs.config.js#L38 )
