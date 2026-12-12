import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { GridLayout } from '../../../../../../tools/runtime/java/awt/GridLayout.js';
import { Pattern } from '../../../../../../tools/runtime/java/util/regex/Pattern.js';
import { JLabel } from '../../../../../../tools/runtime/javax/swing/JLabel.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { MAX_XP_MULTIPLIER } from './SkillCalculator.js';
import { ColorScheme } from '../../ui/ColorScheme.js';
import { FontManager } from '../../ui/FontManager.js';
import { UnitFormatterFactory } from '../../ui/UnitFormatterFactory.js';
import { FlatTextField } from '../../ui/components/FlatTextField.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { NumberFormatException } from '../../../../../../tools/runtime/java/lang/NumberFormatException.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class UICalculatorInputArea extends JPanel {
  static __f_NON_NUMERIC_done = false;
  static get NON_NUMERIC() {
    if (!UICalculatorInputArea.__f_NON_NUMERIC_done) { UICalculatorInputArea.__f_NON_NUMERIC_done = true; UICalculatorInputArea.__f_NON_NUMERIC = Pattern.compile("\\D"); }
    return UICalculatorInputArea.__f_NON_NUMERIC;
  }
  static set NON_NUMERIC(v) { UICalculatorInputArea.__f_NON_NUMERIC = v; UICalculatorInputArea.__f_NON_NUMERIC_done = true; }
  uiFieldCurrentLevel;
  uiFieldCurrentXP;
  uiFieldTargetLevel;
  uiFieldTargetXP;
  uiFieldXPMultiplier;

  getUiFieldCurrentLevel() {
    return this.uiFieldCurrentLevel;
  }

  setUiFieldCurrentLevel(v) {
    this.uiFieldCurrentLevel = v;
  }

  getUiFieldCurrentXP() {
    return this.uiFieldCurrentXP;
  }

  setUiFieldCurrentXP(v) {
    this.uiFieldCurrentXP = v;
  }

  getUiFieldTargetLevel() {
    return this.uiFieldTargetLevel;
  }

  setUiFieldTargetLevel(v) {
    this.uiFieldTargetLevel = v;
  }

  getUiFieldTargetXP() {
    return this.uiFieldTargetXP;
  }

  setUiFieldTargetXP(v) {
    this.uiFieldTargetXP = v;
  }

  getUiFieldXPMultiplier() {
    return this.uiFieldXPMultiplier;
  }

  setUiFieldXPMultiplier(v) {
    this.uiFieldXPMultiplier = v;
  }

  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(...arguments);
    setLayout(new GridLayout(3, 2, 7, 7));
    (this.uiFieldCurrentLevel = this.addComponent("Current Level"));
    (this.uiFieldCurrentXP = this.addComponent("Current Experience"));
    (this.uiFieldTargetLevel = this.addComponent("Target Level"));
    (this.uiFieldTargetXP = this.addComponent("Target Experience"));
    (this.uiFieldXPMultiplier = this.addMultiplicationSpinnerComponent("XP Multiplier", MAX_XP_MULTIPLIER));
  }

  static __clinitDone = false;
  static __clinit() {
    if (UICalculatorInputArea.__clinitDone) return;
    UICalculatorInputArea.__clinitDone = true;
  }

  getCurrentLevelInput() {
    return UICalculatorInputArea.getInput(this.uiFieldCurrentLevel);
  }

  setCurrentLevelInput(value_) {
    UICalculatorInputArea.setInput(this.uiFieldCurrentLevel, value_);
  }

  getCurrentXPInput() {
    return UICalculatorInputArea.getInput(this.uiFieldCurrentXP);
  }

  setCurrentXPInput(value_) {
    UICalculatorInputArea.setInput(this.uiFieldCurrentXP, value_);
  }

  getTargetLevelInput() {
    return UICalculatorInputArea.getInput(this.uiFieldTargetLevel);
  }

  setTargetLevelInput(value_) {
    UICalculatorInputArea.setInput(this.uiFieldTargetLevel, value_);
  }

  getTargetXPInput() {
    return UICalculatorInputArea.getInput(this.uiFieldTargetXP);
  }

  setTargetXPInput(value_) {
    UICalculatorInputArea.setInput(this.uiFieldTargetXP, value_);
  }

  getXPMultiplierInput() {
    return UICalculatorInputArea.getInput(this.uiFieldXPMultiplier);
  }

  setXPMultiplier(value_) {
    UICalculatorInputArea.setInput(this.uiFieldXPMultiplier, value_);
  }

  setNeededXP(value_) {
    this.uiFieldTargetXP.setToolTipText(value_);
  }

  static getInput(...__args) {
    if (__args.length === 1) {
      return UICalculatorInputArea.getInput$1(...__args);
      return UICalculatorInputArea.getInput$1(...__args);
    }
  }

  static getInput$1(field) {
    UICalculatorInputArea.__clinit();
    try {
      return Integer.parseInt(UICalculatorInputArea.NON_NUMERIC.matcher(field.getText()).replaceAll(""));
    }
    catch (e)
    {
      return 0;
    }
  }

  static getInput$1(field) {
    UICalculatorInputArea.__clinit();
    try {
      return Integer.parseInt(UICalculatorInputArea.NON_NUMERIC.matcher(field.getModel().getValue().toString()).replaceAll(""));
    }
    catch (e)
    {
      return 0;
    }
  }

  static setInput(...__args) {
    if (__args.length === 2) {
      return UICalculatorInputArea.setInput$2(...__args);
      return UICalculatorInputArea.setInput$2(...__args);
    }
  }

  static setInput$2(field, value_) {
    UICalculatorInputArea.__clinit();
    field.setText(String.valueOf(value_));
  }

  static setInput$2(field, value_) {
    UICalculatorInputArea.__clinit();
    field.getEditor().getTextField().setValue(value_);
  }

  addComponent(label) {
    let container = new JPanel();
    container.setLayout(new BorderLayout());
    let uiLabel = new JLabel(label);
    let uiInput = new FlatTextField();
    uiInput.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    uiInput.setHoverBackgroundColor(ColorScheme.DARK_GRAY_HOVER_COLOR);
    uiInput.setBorder(new EmptyBorder(5, 7, 5, 7));
    uiLabel.setFont(FontManager.getRunescapeSmallFont());
    uiLabel.setBorder(new EmptyBorder(0, 0, 4, 0));
    uiLabel.setForeground(Color.WHITE);
    container.add(uiLabel, BorderLayout.NORTH);
    container.add(uiInput, BorderLayout.CENTER);
    add(container);
    return uiInput.getTextField();
  }

  addMultiplicationSpinnerComponent(label, max) {
    let container = new JPanel();
    container.setLayout(new BorderLayout());
    let uiLabel = new JLabel(label);
    let model = new SpinnerNumberModel(1, 1, max, 1);
    let uiInput = new JSpinner(model);
    let editor = uiInput.getEditor();
    let spinnerTextField = editor.getTextField();
    spinnerTextField.setHorizontalAlignment(JTextField.LEFT);
    spinnerTextField.setFormatterFactory(new UnitFormatterFactory(spinnerTextField.getFormatterFactory(), "x"));
    uiInput.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    uiInput.setBorder(new EmptyBorder(5, 7, 5, 7));
    uiLabel.setFont(FontManager.getRunescapeSmallFont());
    uiLabel.setBorder(new EmptyBorder(0, 0, 4, 0));
    uiLabel.setForeground(Color.WHITE);
    container.add(uiLabel, BorderLayout.NORTH);
    container.add(uiInput, BorderLayout.CENTER);
    add(container);
    return uiInput;
  }

}

