const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

function setup(existingLayer) {
  const nodes = {};
  for (const id of ['signup-form', 'name', 'email', 'name-error', 'email-error', 'signup-success']) {
    nodes[id] = {id, value:'', hidden:id === 'signup-success', textContent:'', attributes:{}, listeners:{},
      setAttribute(key,value){this.attributes[key]=value},
      hasAttribute(key){return key in this.attributes},
      addEventListener(event,fn){this.listeners[event]=fn},
      focus(){this.focused=true},
      get validity(){return {valid:/^[^\s@]+@[^\s@]+$/.test(this.value)}}};
  }
  const window = existingLayer ? {dataLayer:existingLayer} : {};
  vm.runInNewContext(fs.readFileSync('dist/assets/signup.js','utf8'), {window,document:{getElementById:id=>nodes[id]}});
  const submit = () => {let prevented=false; nodes['signup-form'].listeners.submit({preventDefault(){prevented=true}}); assert.equal(prevented,true)};
  return {nodes,window,submit};
}

test('empty fields and whitespace-only names show inline errors with no event',()=>{
  const {nodes,window,submit}=setup();
  submit();
  assert.equal(nodes['name-error'].textContent,'Please enter your name.');
  assert.equal(nodes['email-error'].textContent,'Please enter a valid email address.');
  nodes.name.value='   '; nodes.email.value='alex@example.com'; submit();
  assert.equal(nodes.name.attributes['aria-invalid'],'true');
  assert.equal(window.dataLayer.length,0);
  assert.equal(nodes['signup-success'].hidden,true);
});

test('malformed email addresses never emit a lead',()=>{
  for (const email of ['', 'invalid', 'a@', '@example.com', 'a@b', 'a b@example.com', 'a@@example.com']) {
    const {nodes,window,submit}=setup();
    nodes.name.value='Alex'; nodes.email.value=email; submit();
    assert.equal(nodes.email.attributes['aria-invalid'],'true',email);
    assert.equal(window.dataLayer.length,0,email);
  }
});

test('successful signup preserves dataLayer and emits the exact event once',()=>{
  const layer=[{event:'existing'}];
  const {nodes,window,submit}=setup(layer);
  nodes.name.value='Alex'; nodes.email.value=' alex+store@example.com ';
  submit(); submit();
  assert.equal(window.dataLayer,layer);
  assert.deepEqual(JSON.parse(JSON.stringify(layer)),[{event:'existing'},{event:'generate_lead',plan:'starter'}]);
  assert.equal(nodes['signup-form'].hidden,true);
  assert.equal(nodes['signup-success'].hidden,false);
  assert.equal(nodes['signup-success'].focused,true);
});
