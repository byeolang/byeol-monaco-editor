# Byeol language support for Monaco Editor

## Usage

* get latest version of byeol language file from release page.
* import into your javascript file and bind to your monaco editor.

## Example

```javascript
import * as monaco from 'https://cdn.jsdelivr.net/npm/monaco-editor@0.52.2/+esm';
import { byeolLanguage } from './monaco-editor-byeol-language-min.mjs';

monaco.languages.register({id: 'byeol'});
monaco.languages.setMonarchTokensProvider('byeol', byeolLanguage);

export const editor =
monaco.editor.create(document.getElementById('yourEditorDiv'), {
  language: 'byeol',
  // define more properties for the editor
});
```
