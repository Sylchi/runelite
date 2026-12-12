import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { TrackDefinition } from '../TrackDefinition.js';
import { InputStream } from '../../io/InputStream.js';
import { OutputStream } from '../../io/OutputStream.js';
import { RuntimeException } from '../../../../../../tools/runtime/java/lang/RuntimeException.js';

export class TrackLoader {
  static __f_MTHD_MAGIC_done = false;
  static get MTHD_MAGIC() {
    if (!TrackLoader.__f_MTHD_MAGIC_done) { TrackLoader.__f_MTHD_MAGIC_done = true; TrackLoader.__f_MTHD_MAGIC = 1297377380; }
    return TrackLoader.__f_MTHD_MAGIC;
  }
  static set MTHD_MAGIC(v) { TrackLoader.__f_MTHD_MAGIC = v; TrackLoader.__f_MTHD_MAGIC_done = true; }
  static __f_MTRK_MAGIC_done = false;
  static get MTRK_MAGIC() {
    if (!TrackLoader.__f_MTRK_MAGIC_done) { TrackLoader.__f_MTRK_MAGIC_done = true; TrackLoader.__f_MTRK_MAGIC = 1297379947; }
    return TrackLoader.__f_MTRK_MAGIC;
  }
  static set MTRK_MAGIC(v) { TrackLoader.__f_MTRK_MAGIC = v; TrackLoader.__f_MTRK_MAGIC_done = true; }
  static __f_NOTE_ON_done = false;
  static get NOTE_ON() {
    if (!TrackLoader.__f_NOTE_ON_done) { TrackLoader.__f_NOTE_ON_done = true; TrackLoader.__f_NOTE_ON = 144; }
    return TrackLoader.__f_NOTE_ON;
  }
  static set NOTE_ON(v) { TrackLoader.__f_NOTE_ON = v; TrackLoader.__f_NOTE_ON_done = true; }
  static __f_NOTE_OFF_done = false;
  static get NOTE_OFF() {
    if (!TrackLoader.__f_NOTE_OFF_done) { TrackLoader.__f_NOTE_OFF_done = true; TrackLoader.__f_NOTE_OFF = 128; }
    return TrackLoader.__f_NOTE_OFF;
  }
  static set NOTE_OFF(v) { TrackLoader.__f_NOTE_OFF = v; TrackLoader.__f_NOTE_OFF_done = true; }
  static __f_CONTROL_CHANGE_done = false;
  static get CONTROL_CHANGE() {
    if (!TrackLoader.__f_CONTROL_CHANGE_done) { TrackLoader.__f_CONTROL_CHANGE_done = true; TrackLoader.__f_CONTROL_CHANGE = 176; }
    return TrackLoader.__f_CONTROL_CHANGE;
  }
  static set CONTROL_CHANGE(v) { TrackLoader.__f_CONTROL_CHANGE = v; TrackLoader.__f_CONTROL_CHANGE_done = true; }
  static __f_PITCH_WHEEL_CHANGE_done = false;
  static get PITCH_WHEEL_CHANGE() {
    if (!TrackLoader.__f_PITCH_WHEEL_CHANGE_done) { TrackLoader.__f_PITCH_WHEEL_CHANGE_done = true; TrackLoader.__f_PITCH_WHEEL_CHANGE = 224; }
    return TrackLoader.__f_PITCH_WHEEL_CHANGE;
  }
  static set PITCH_WHEEL_CHANGE(v) { TrackLoader.__f_PITCH_WHEEL_CHANGE = v; TrackLoader.__f_PITCH_WHEEL_CHANGE_done = true; }
  static __f_CHANNEL_PRESSURE_done = false;
  static get CHANNEL_PRESSURE() {
    if (!TrackLoader.__f_CHANNEL_PRESSURE_done) { TrackLoader.__f_CHANNEL_PRESSURE_done = true; TrackLoader.__f_CHANNEL_PRESSURE = 208; }
    return TrackLoader.__f_CHANNEL_PRESSURE;
  }
  static set CHANNEL_PRESSURE(v) { TrackLoader.__f_CHANNEL_PRESSURE = v; TrackLoader.__f_CHANNEL_PRESSURE_done = true; }
  static __f_POLYPHONIC_KEY_PRESSURE_done = false;
  static get POLYPHONIC_KEY_PRESSURE() {
    if (!TrackLoader.__f_POLYPHONIC_KEY_PRESSURE_done) { TrackLoader.__f_POLYPHONIC_KEY_PRESSURE_done = true; TrackLoader.__f_POLYPHONIC_KEY_PRESSURE = 160; }
    return TrackLoader.__f_POLYPHONIC_KEY_PRESSURE;
  }
  static set POLYPHONIC_KEY_PRESSURE(v) { TrackLoader.__f_POLYPHONIC_KEY_PRESSURE = v; TrackLoader.__f_POLYPHONIC_KEY_PRESSURE_done = true; }
  static __f_PROGRAM_CHANGE_done = false;
  static get PROGRAM_CHANGE() {
    if (!TrackLoader.__f_PROGRAM_CHANGE_done) { TrackLoader.__f_PROGRAM_CHANGE_done = true; TrackLoader.__f_PROGRAM_CHANGE = 192; }
    return TrackLoader.__f_PROGRAM_CHANGE;
  }
  static set PROGRAM_CHANGE(v) { TrackLoader.__f_PROGRAM_CHANGE = v; TrackLoader.__f_PROGRAM_CHANGE_done = true; }
  static __f_META_done = false;
  static get META() {
    if (!TrackLoader.__f_META_done) { TrackLoader.__f_META_done = true; TrackLoader.__f_META = 255; }
    return TrackLoader.__f_META;
  }
  static set META(v) { TrackLoader.__f_META = v; TrackLoader.__f_META_done = true; }
  static __f_END_OF_TRACK_done = false;
  static get END_OF_TRACK() {
    if (!TrackLoader.__f_END_OF_TRACK_done) { TrackLoader.__f_END_OF_TRACK_done = true; TrackLoader.__f_END_OF_TRACK = 47; }
    return TrackLoader.__f_END_OF_TRACK;
  }
  static set END_OF_TRACK(v) { TrackLoader.__f_END_OF_TRACK = v; TrackLoader.__f_END_OF_TRACK_done = true; }
  static __f_TEMPO_done = false;
  static get TEMPO() {
    if (!TrackLoader.__f_TEMPO_done) { TrackLoader.__f_TEMPO_done = true; TrackLoader.__f_TEMPO = 81; }
    return TrackLoader.__f_TEMPO;
  }
  static set TEMPO(v) { TrackLoader.__f_TEMPO = v; TrackLoader.__f_TEMPO_done = true; }
  static __f_CONTROLLER_BANK_SELECT_done = false;
  static get CONTROLLER_BANK_SELECT() {
    if (!TrackLoader.__f_CONTROLLER_BANK_SELECT_done) { TrackLoader.__f_CONTROLLER_BANK_SELECT_done = true; TrackLoader.__f_CONTROLLER_BANK_SELECT = 0; }
    return TrackLoader.__f_CONTROLLER_BANK_SELECT;
  }
  static set CONTROLLER_BANK_SELECT(v) { TrackLoader.__f_CONTROLLER_BANK_SELECT = v; TrackLoader.__f_CONTROLLER_BANK_SELECT_done = true; }
  static __f_CONTROLLER_MODULATION_WHEEL_done = false;
  static get CONTROLLER_MODULATION_WHEEL() {
    if (!TrackLoader.__f_CONTROLLER_MODULATION_WHEEL_done) { TrackLoader.__f_CONTROLLER_MODULATION_WHEEL_done = true; TrackLoader.__f_CONTROLLER_MODULATION_WHEEL = 1; }
    return TrackLoader.__f_CONTROLLER_MODULATION_WHEEL;
  }
  static set CONTROLLER_MODULATION_WHEEL(v) { TrackLoader.__f_CONTROLLER_MODULATION_WHEEL = v; TrackLoader.__f_CONTROLLER_MODULATION_WHEEL_done = true; }
  static __f_CONTROLLER_CHANNEL_VOLUME_done = false;
  static get CONTROLLER_CHANNEL_VOLUME() {
    if (!TrackLoader.__f_CONTROLLER_CHANNEL_VOLUME_done) { TrackLoader.__f_CONTROLLER_CHANNEL_VOLUME_done = true; TrackLoader.__f_CONTROLLER_CHANNEL_VOLUME = 7; }
    return TrackLoader.__f_CONTROLLER_CHANNEL_VOLUME;
  }
  static set CONTROLLER_CHANNEL_VOLUME(v) { TrackLoader.__f_CONTROLLER_CHANNEL_VOLUME = v; TrackLoader.__f_CONTROLLER_CHANNEL_VOLUME_done = true; }
  static __f_CONTROLLER_PAN_done = false;
  static get CONTROLLER_PAN() {
    if (!TrackLoader.__f_CONTROLLER_PAN_done) { TrackLoader.__f_CONTROLLER_PAN_done = true; TrackLoader.__f_CONTROLLER_PAN = 10; }
    return TrackLoader.__f_CONTROLLER_PAN;
  }
  static set CONTROLLER_PAN(v) { TrackLoader.__f_CONTROLLER_PAN = v; TrackLoader.__f_CONTROLLER_PAN_done = true; }
  static __f_CONTROLLER_BANK_SELECT_2_done = false;
  static get CONTROLLER_BANK_SELECT_2() {
    if (!TrackLoader.__f_CONTROLLER_BANK_SELECT_2_done) { TrackLoader.__f_CONTROLLER_BANK_SELECT_2_done = true; TrackLoader.__f_CONTROLLER_BANK_SELECT_2 = 32; }
    return TrackLoader.__f_CONTROLLER_BANK_SELECT_2;
  }
  static set CONTROLLER_BANK_SELECT_2(v) { TrackLoader.__f_CONTROLLER_BANK_SELECT_2 = v; TrackLoader.__f_CONTROLLER_BANK_SELECT_2_done = true; }
  static __f_CONTROLLER_MODULATION_WHEEL2_done = false;
  static get CONTROLLER_MODULATION_WHEEL2() {
    if (!TrackLoader.__f_CONTROLLER_MODULATION_WHEEL2_done) { TrackLoader.__f_CONTROLLER_MODULATION_WHEEL2_done = true; TrackLoader.__f_CONTROLLER_MODULATION_WHEEL2 = 33; }
    return TrackLoader.__f_CONTROLLER_MODULATION_WHEEL2;
  }
  static set CONTROLLER_MODULATION_WHEEL2(v) { TrackLoader.__f_CONTROLLER_MODULATION_WHEEL2 = v; TrackLoader.__f_CONTROLLER_MODULATION_WHEEL2_done = true; }
  static __f_CONTROLLER_CHANNEL_VOLUME_2_done = false;
  static get CONTROLLER_CHANNEL_VOLUME_2() {
    if (!TrackLoader.__f_CONTROLLER_CHANNEL_VOLUME_2_done) { TrackLoader.__f_CONTROLLER_CHANNEL_VOLUME_2_done = true; TrackLoader.__f_CONTROLLER_CHANNEL_VOLUME_2 = 39; }
    return TrackLoader.__f_CONTROLLER_CHANNEL_VOLUME_2;
  }
  static set CONTROLLER_CHANNEL_VOLUME_2(v) { TrackLoader.__f_CONTROLLER_CHANNEL_VOLUME_2 = v; TrackLoader.__f_CONTROLLER_CHANNEL_VOLUME_2_done = true; }
  static __f_CONTROLLER_PAN_2_done = false;
  static get CONTROLLER_PAN_2() {
    if (!TrackLoader.__f_CONTROLLER_PAN_2_done) { TrackLoader.__f_CONTROLLER_PAN_2_done = true; TrackLoader.__f_CONTROLLER_PAN_2 = 42; }
    return TrackLoader.__f_CONTROLLER_PAN_2;
  }
  static set CONTROLLER_PAN_2(v) { TrackLoader.__f_CONTROLLER_PAN_2 = v; TrackLoader.__f_CONTROLLER_PAN_2_done = true; }
  static __f_CONTROLLER_DAMPER_PEDAL_done = false;
  static get CONTROLLER_DAMPER_PEDAL() {
    if (!TrackLoader.__f_CONTROLLER_DAMPER_PEDAL_done) { TrackLoader.__f_CONTROLLER_DAMPER_PEDAL_done = true; TrackLoader.__f_CONTROLLER_DAMPER_PEDAL = 64; }
    return TrackLoader.__f_CONTROLLER_DAMPER_PEDAL;
  }
  static set CONTROLLER_DAMPER_PEDAL(v) { TrackLoader.__f_CONTROLLER_DAMPER_PEDAL = v; TrackLoader.__f_CONTROLLER_DAMPER_PEDAL_done = true; }
  static __f_CONTROLLER_PORTAMENTO_done = false;
  static get CONTROLLER_PORTAMENTO() {
    if (!TrackLoader.__f_CONTROLLER_PORTAMENTO_done) { TrackLoader.__f_CONTROLLER_PORTAMENTO_done = true; TrackLoader.__f_CONTROLLER_PORTAMENTO = 65; }
    return TrackLoader.__f_CONTROLLER_PORTAMENTO;
  }
  static set CONTROLLER_PORTAMENTO(v) { TrackLoader.__f_CONTROLLER_PORTAMENTO = v; TrackLoader.__f_CONTROLLER_PORTAMENTO_done = true; }
  static __f_CONTROLLER_NON_REGISTERED_PARAMETER_NUMBER_LSB_done = false;
  static get CONTROLLER_NON_REGISTERED_PARAMETER_NUMBER_LSB() {
    if (!TrackLoader.__f_CONTROLLER_NON_REGISTERED_PARAMETER_NUMBER_LSB_done) { TrackLoader.__f_CONTROLLER_NON_REGISTERED_PARAMETER_NUMBER_LSB_done = true; TrackLoader.__f_CONTROLLER_NON_REGISTERED_PARAMETER_NUMBER_LSB = 98; }
    return TrackLoader.__f_CONTROLLER_NON_REGISTERED_PARAMETER_NUMBER_LSB;
  }
  static set CONTROLLER_NON_REGISTERED_PARAMETER_NUMBER_LSB(v) { TrackLoader.__f_CONTROLLER_NON_REGISTERED_PARAMETER_NUMBER_LSB = v; TrackLoader.__f_CONTROLLER_NON_REGISTERED_PARAMETER_NUMBER_LSB_done = true; }
  static __f_CONTROLLER_NON_REGISTERED_PARAMETER_NUMBER_MSB_done = false;
  static get CONTROLLER_NON_REGISTERED_PARAMETER_NUMBER_MSB() {
    if (!TrackLoader.__f_CONTROLLER_NON_REGISTERED_PARAMETER_NUMBER_MSB_done) { TrackLoader.__f_CONTROLLER_NON_REGISTERED_PARAMETER_NUMBER_MSB_done = true; TrackLoader.__f_CONTROLLER_NON_REGISTERED_PARAMETER_NUMBER_MSB = 99; }
    return TrackLoader.__f_CONTROLLER_NON_REGISTERED_PARAMETER_NUMBER_MSB;
  }
  static set CONTROLLER_NON_REGISTERED_PARAMETER_NUMBER_MSB(v) { TrackLoader.__f_CONTROLLER_NON_REGISTERED_PARAMETER_NUMBER_MSB = v; TrackLoader.__f_CONTROLLER_NON_REGISTERED_PARAMETER_NUMBER_MSB_done = true; }
  static __f_CONTROLLER_REGISTERED_PARAMETER_NUMBER_LSB_done = false;
  static get CONTROLLER_REGISTERED_PARAMETER_NUMBER_LSB() {
    if (!TrackLoader.__f_CONTROLLER_REGISTERED_PARAMETER_NUMBER_LSB_done) { TrackLoader.__f_CONTROLLER_REGISTERED_PARAMETER_NUMBER_LSB_done = true; TrackLoader.__f_CONTROLLER_REGISTERED_PARAMETER_NUMBER_LSB = 100; }
    return TrackLoader.__f_CONTROLLER_REGISTERED_PARAMETER_NUMBER_LSB;
  }
  static set CONTROLLER_REGISTERED_PARAMETER_NUMBER_LSB(v) { TrackLoader.__f_CONTROLLER_REGISTERED_PARAMETER_NUMBER_LSB = v; TrackLoader.__f_CONTROLLER_REGISTERED_PARAMETER_NUMBER_LSB_done = true; }
  static __f_CONTROLLER_REGISTERED_PARAMETER_NUMBER_MSB_done = false;
  static get CONTROLLER_REGISTERED_PARAMETER_NUMBER_MSB() {
    if (!TrackLoader.__f_CONTROLLER_REGISTERED_PARAMETER_NUMBER_MSB_done) { TrackLoader.__f_CONTROLLER_REGISTERED_PARAMETER_NUMBER_MSB_done = true; TrackLoader.__f_CONTROLLER_REGISTERED_PARAMETER_NUMBER_MSB = 101; }
    return TrackLoader.__f_CONTROLLER_REGISTERED_PARAMETER_NUMBER_MSB;
  }
  static set CONTROLLER_REGISTERED_PARAMETER_NUMBER_MSB(v) { TrackLoader.__f_CONTROLLER_REGISTERED_PARAMETER_NUMBER_MSB = v; TrackLoader.__f_CONTROLLER_REGISTERED_PARAMETER_NUMBER_MSB_done = true; }
  static __f_CONTROLLER_ALL_SOUND_OFF_done = false;
  static get CONTROLLER_ALL_SOUND_OFF() {
    if (!TrackLoader.__f_CONTROLLER_ALL_SOUND_OFF_done) { TrackLoader.__f_CONTROLLER_ALL_SOUND_OFF_done = true; TrackLoader.__f_CONTROLLER_ALL_SOUND_OFF = 120; }
    return TrackLoader.__f_CONTROLLER_ALL_SOUND_OFF;
  }
  static set CONTROLLER_ALL_SOUND_OFF(v) { TrackLoader.__f_CONTROLLER_ALL_SOUND_OFF = v; TrackLoader.__f_CONTROLLER_ALL_SOUND_OFF_done = true; }
  static __f_CONTROLLER_RESET_ALL_CONTROLLERS_done = false;
  static get CONTROLLER_RESET_ALL_CONTROLLERS() {
    if (!TrackLoader.__f_CONTROLLER_RESET_ALL_CONTROLLERS_done) { TrackLoader.__f_CONTROLLER_RESET_ALL_CONTROLLERS_done = true; TrackLoader.__f_CONTROLLER_RESET_ALL_CONTROLLERS = 121; }
    return TrackLoader.__f_CONTROLLER_RESET_ALL_CONTROLLERS;
  }
  static set CONTROLLER_RESET_ALL_CONTROLLERS(v) { TrackLoader.__f_CONTROLLER_RESET_ALL_CONTROLLERS = v; TrackLoader.__f_CONTROLLER_RESET_ALL_CONTROLLERS_done = true; }
  static __f_CONTROLLER_ALL_NOTES_OFF_done = false;
  static get CONTROLLER_ALL_NOTES_OFF() {
    if (!TrackLoader.__f_CONTROLLER_ALL_NOTES_OFF_done) { TrackLoader.__f_CONTROLLER_ALL_NOTES_OFF_done = true; TrackLoader.__f_CONTROLLER_ALL_NOTES_OFF = 123; }
    return TrackLoader.__f_CONTROLLER_ALL_NOTES_OFF;
  }
  static set CONTROLLER_ALL_NOTES_OFF(v) { TrackLoader.__f_CONTROLLER_ALL_NOTES_OFF = v; TrackLoader.__f_CONTROLLER_ALL_NOTES_OFF_done = true; }
  static __f_JAG_NOTE_ON_done = false;
  static get JAG_NOTE_ON() {
    if (!TrackLoader.__f_JAG_NOTE_ON_done) { TrackLoader.__f_JAG_NOTE_ON_done = true; TrackLoader.__f_JAG_NOTE_ON = 0; }
    return TrackLoader.__f_JAG_NOTE_ON;
  }
  static set JAG_NOTE_ON(v) { TrackLoader.__f_JAG_NOTE_ON = v; TrackLoader.__f_JAG_NOTE_ON_done = true; }
  static __f_JAG_NOTE_OFF_done = false;
  static get JAG_NOTE_OFF() {
    if (!TrackLoader.__f_JAG_NOTE_OFF_done) { TrackLoader.__f_JAG_NOTE_OFF_done = true; TrackLoader.__f_JAG_NOTE_OFF = 1; }
    return TrackLoader.__f_JAG_NOTE_OFF;
  }
  static set JAG_NOTE_OFF(v) { TrackLoader.__f_JAG_NOTE_OFF = v; TrackLoader.__f_JAG_NOTE_OFF_done = true; }
  static __f_JAG_CONTROL_CHANGE_done = false;
  static get JAG_CONTROL_CHANGE() {
    if (!TrackLoader.__f_JAG_CONTROL_CHANGE_done) { TrackLoader.__f_JAG_CONTROL_CHANGE_done = true; TrackLoader.__f_JAG_CONTROL_CHANGE = 2; }
    return TrackLoader.__f_JAG_CONTROL_CHANGE;
  }
  static set JAG_CONTROL_CHANGE(v) { TrackLoader.__f_JAG_CONTROL_CHANGE = v; TrackLoader.__f_JAG_CONTROL_CHANGE_done = true; }
  static __f_JAG_PITCH_BEND_done = false;
  static get JAG_PITCH_BEND() {
    if (!TrackLoader.__f_JAG_PITCH_BEND_done) { TrackLoader.__f_JAG_PITCH_BEND_done = true; TrackLoader.__f_JAG_PITCH_BEND = 3; }
    return TrackLoader.__f_JAG_PITCH_BEND;
  }
  static set JAG_PITCH_BEND(v) { TrackLoader.__f_JAG_PITCH_BEND = v; TrackLoader.__f_JAG_PITCH_BEND_done = true; }
  static __f_JAG_CHANNEL_PRESSURE_done = false;
  static get JAG_CHANNEL_PRESSURE() {
    if (!TrackLoader.__f_JAG_CHANNEL_PRESSURE_done) { TrackLoader.__f_JAG_CHANNEL_PRESSURE_done = true; TrackLoader.__f_JAG_CHANNEL_PRESSURE = 4; }
    return TrackLoader.__f_JAG_CHANNEL_PRESSURE;
  }
  static set JAG_CHANNEL_PRESSURE(v) { TrackLoader.__f_JAG_CHANNEL_PRESSURE = v; TrackLoader.__f_JAG_CHANNEL_PRESSURE_done = true; }
  static __f_JAG_POLY_PRESSURE_done = false;
  static get JAG_POLY_PRESSURE() {
    if (!TrackLoader.__f_JAG_POLY_PRESSURE_done) { TrackLoader.__f_JAG_POLY_PRESSURE_done = true; TrackLoader.__f_JAG_POLY_PRESSURE = 5; }
    return TrackLoader.__f_JAG_POLY_PRESSURE;
  }
  static set JAG_POLY_PRESSURE(v) { TrackLoader.__f_JAG_POLY_PRESSURE = v; TrackLoader.__f_JAG_POLY_PRESSURE_done = true; }
  static __f_JAG_PROGRAM_CHANGE_done = false;
  static get JAG_PROGRAM_CHANGE() {
    if (!TrackLoader.__f_JAG_PROGRAM_CHANGE_done) { TrackLoader.__f_JAG_PROGRAM_CHANGE_done = true; TrackLoader.__f_JAG_PROGRAM_CHANGE = 6; }
    return TrackLoader.__f_JAG_PROGRAM_CHANGE;
  }
  static set JAG_PROGRAM_CHANGE(v) { TrackLoader.__f_JAG_PROGRAM_CHANGE = v; TrackLoader.__f_JAG_PROGRAM_CHANGE_done = true; }
  static __f_JAG_END_OF_TRACK_done = false;
  static get JAG_END_OF_TRACK() {
    if (!TrackLoader.__f_JAG_END_OF_TRACK_done) { TrackLoader.__f_JAG_END_OF_TRACK_done = true; TrackLoader.__f_JAG_END_OF_TRACK = 7; }
    return TrackLoader.__f_JAG_END_OF_TRACK;
  }
  static set JAG_END_OF_TRACK(v) { TrackLoader.__f_JAG_END_OF_TRACK = v; TrackLoader.__f_JAG_END_OF_TRACK_done = true; }
  static __f_JAG_TEMPO_done = false;
  static get JAG_TEMPO() {
    if (!TrackLoader.__f_JAG_TEMPO_done) { TrackLoader.__f_JAG_TEMPO_done = true; TrackLoader.__f_JAG_TEMPO = 23; }
    return TrackLoader.__f_JAG_TEMPO;
  }
  static set JAG_TEMPO(v) { TrackLoader.__f_JAG_TEMPO = v; TrackLoader.__f_JAG_TEMPO_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (TrackLoader.__clinitDone) return;
    TrackLoader.__clinitDone = true;
  }

  load(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'number') return this.load$1(...__args);
    }
    if (__args.length === 2) {
      if (__args[0] instanceof TrackDefinition && __args[1] instanceof InputStream) return this.load$2(...__args);
    }
  }

  load$1(b) {
    let def = new TrackDefinition();
    this.load(def, new InputStream(b));
    return def;
  }

  load$2(def, var1) {
    var1.setOffset((var1.getLength() - 3));
    let tracks = var1.readUnsignedByte();
    let division = var1.readUnsignedShort();
    let offset = (14 + (tracks * 10));
    var1.setOffset(0);
    let tempoOpcodes = 0;
    let ctrlChangeOpcodes = 0;
    let noteOnOpcodes = 0;
    let noteOffOpcodes = 0;
    let wheelChangeOpcodes = 0;
    let chnnlAfterTchOpcodes = 0;
    let keyAfterTchOpcodes = 0;
    let progmChangeOpcodes = 0;
    let var13;
    let opcode;
    let controlChangeIndex;
    for ((var13 = 0); (var13 < tracks); (var13++))
    {
      (opcode = (-1));
      while (true)
      {
        (controlChangeIndex = var1.readUnsignedByte());
        if ((controlChangeIndex != opcode))
        {
          (offset++);
        }
        (opcode = (controlChangeIndex & 15));
        if ((controlChangeIndex == TrackLoader.JAG_END_OF_TRACK))
        {
          break;
        }
        if ((controlChangeIndex == TrackLoader.JAG_TEMPO))
        {
          (tempoOpcodes++);
        }
        else
        if ((opcode == TrackLoader.JAG_NOTE_ON))
        {
          (noteOnOpcodes++);
        }
        else
        if ((opcode == TrackLoader.JAG_NOTE_OFF))
        {
          (noteOffOpcodes++);
        }
        else
        if ((opcode == TrackLoader.JAG_CONTROL_CHANGE))
        {
          (ctrlChangeOpcodes++);
        }
        else
        if ((opcode == TrackLoader.JAG_PITCH_BEND))
        {
          (wheelChangeOpcodes++);
        }
        else
        if ((opcode == TrackLoader.JAG_CHANNEL_PRESSURE))
        {
          (chnnlAfterTchOpcodes++);
        }
        else
        if ((opcode == TrackLoader.JAG_POLY_PRESSURE))
        {
          (keyAfterTchOpcodes++);
        }
        else
        if ((opcode == TrackLoader.JAG_PROGRAM_CHANGE))
        {
          (progmChangeOpcodes++);
        }
        else
        {
          throw new RuntimeException();
        }
      }
    }
    (offset += (5 * tempoOpcodes));
    (offset += (2 * ((((noteOnOpcodes + noteOffOpcodes) + ctrlChangeOpcodes) + wheelChangeOpcodes) + keyAfterTchOpcodes)));
    (offset += (chnnlAfterTchOpcodes + progmChangeOpcodes));
    (var13 = var1.getOffset());
    (opcode = ((((((((tracks + tempoOpcodes) + ctrlChangeOpcodes) + noteOnOpcodes) + noteOffOpcodes) + wheelChangeOpcodes) + chnnlAfterTchOpcodes) + keyAfterTchOpcodes) + progmChangeOpcodes));
    for ((controlChangeIndex = 0); (controlChangeIndex < opcode); (controlChangeIndex++))
    {
      var1.readVarInt();
    }
    (offset += (var1.getOffset() - var13));
    (controlChangeIndex = var1.getOffset());
    let modulationWheelSize = 0;
    let modulationWheel2Size = 0;
    let channelVolumeSize = 0;
    let channelVolume2Size = 0;
    let panSize = 0;
    let pan2Size = 0;
    let nonRegisteredMsbSize = 0;
    let nonRegisteredLsbSize = 0;
    let registeredNumberMsb = 0;
    let registeredLsbSize = 0;
    let commandsSize = 0;
    let otherSize = 0;
    let controllerNumber = 0;
    let var29;
    for ((var29 = 0); (var29 < ctrlChangeOpcodes); (var29++))
    {
      (controllerNumber = ((controllerNumber + var1.readUnsignedByte()) & 127));
      if (((controllerNumber == TrackLoader.CONTROLLER_BANK_SELECT) || (controllerNumber == TrackLoader.CONTROLLER_BANK_SELECT_2)))
      {
        (progmChangeOpcodes++);
      }
      else
      if ((controllerNumber == TrackLoader.CONTROLLER_MODULATION_WHEEL))
      {
        (modulationWheelSize++);
      }
      else
      if ((controllerNumber == TrackLoader.CONTROLLER_MODULATION_WHEEL2))
      {
        (modulationWheel2Size++);
      }
      else
      if ((controllerNumber == TrackLoader.CONTROLLER_CHANNEL_VOLUME))
      {
        (channelVolumeSize++);
      }
      else
      if ((controllerNumber == TrackLoader.CONTROLLER_CHANNEL_VOLUME_2))
      {
        (channelVolume2Size++);
      }
      else
      if ((controllerNumber == TrackLoader.CONTROLLER_PAN))
      {
        (panSize++);
      }
      else
      if ((controllerNumber == TrackLoader.CONTROLLER_PAN_2))
      {
        (pan2Size++);
      }
      else
      if ((controllerNumber == TrackLoader.CONTROLLER_NON_REGISTERED_PARAMETER_NUMBER_MSB))
      {
        (nonRegisteredMsbSize++);
      }
      else
      if ((controllerNumber == TrackLoader.CONTROLLER_NON_REGISTERED_PARAMETER_NUMBER_LSB))
      {
        (nonRegisteredLsbSize++);
      }
      else
      if ((controllerNumber == TrackLoader.CONTROLLER_REGISTERED_PARAMETER_NUMBER_MSB))
      {
        (registeredNumberMsb++);
      }
      else
      if ((controllerNumber == TrackLoader.CONTROLLER_REGISTERED_PARAMETER_NUMBER_LSB))
      {
        (registeredLsbSize++);
      }
      else
      if ((((((controllerNumber != TrackLoader.CONTROLLER_DAMPER_PEDAL) && (controllerNumber != TrackLoader.CONTROLLER_PORTAMENTO)) && (controllerNumber != TrackLoader.CONTROLLER_ALL_SOUND_OFF)) && (controllerNumber != TrackLoader.CONTROLLER_RESET_ALL_CONTROLLERS)) && (controllerNumber != TrackLoader.CONTROLLER_ALL_NOTES_OFF)))
      {
        (otherSize++);
      }
      else
      {
        (commandsSize++);
      }
    }
    (var29 = 0);
    let commandsIndex = var1.getOffset();
    var1.skip(commandsSize);
    let polyPressureIndex = var1.getOffset();
    var1.skip(keyAfterTchOpcodes);
    let channelPressureIndex = var1.getOffset();
    var1.skip(chnnlAfterTchOpcodes);
    let pitchWheelHighIndex = var1.getOffset();
    var1.skip(wheelChangeOpcodes);
    let modulationWheelOffset = var1.getOffset();
    var1.skip(modulationWheelSize);
    let channelVolumeOffset = var1.getOffset();
    var1.skip(channelVolumeSize);
    let panOffset = var1.getOffset();
    var1.skip(panSize);
    let notesIndex = var1.getOffset();
    var1.skip(((noteOnOpcodes + noteOffOpcodes) + keyAfterTchOpcodes));
    let notesOnIndex = var1.getOffset();
    var1.skip(noteOnOpcodes);
    let otherIndex = var1.getOffset();
    var1.skip(otherSize);
    let notesOffIndex = var1.getOffset();
    var1.skip(noteOffOpcodes);
    let modulationWheel2Offset = var1.getOffset();
    var1.skip(modulationWheel2Size);
    let channelVolume2Offset = var1.getOffset();
    var1.skip(channelVolume2Size);
    let pan2Offset = var1.getOffset();
    var1.skip(pan2Size);
    let programChangeIndex = var1.getOffset();
    var1.skip(progmChangeOpcodes);
    let pitchWheelLowIndex = var1.getOffset();
    var1.skip(wheelChangeOpcodes);
    let nonRegisteredMsbIndex = var1.getOffset();
    var1.skip(nonRegisteredMsbSize);
    let nonRegisteredLsbIndex = var1.getOffset();
    var1.skip(nonRegisteredLsbSize);
    let registeredMsbIndex = var1.getOffset();
    var1.skip(registeredNumberMsb);
    let registeredLsbIndex = var1.getOffset();
    var1.skip(registeredLsbSize);
    let tempoOffset = var1.getOffset();
    var1.skip((tempoOpcodes * 3));
    let var51 = new OutputStream(offset);
    var51.writeInt(TrackLoader.MTHD_MAGIC);
    var51.writeInt(6);
    var51.writeShort(((tracks > 1) ? 1 : 0));
    var51.writeShort(tracks);
    var51.writeShort(division);
    var1.setOffset(var13);
    let channel = 0;
    let var53 = 0;
    let var54 = 0;
    let var55 = 0;
    let var56 = 0;
    let var57 = 0;
    let var58 = 0;
    let var59 = new Int32Array(128);
    (controllerNumber = 0);
    label361:
    for (let var60 = 0; (var60 < tracks); (var60++))
    {
      var51.writeInt(TrackLoader.MTRK_MAGIC);
      var51.skip(4);
      let var61 = var51.getOffset();
      let var62 = (-1);
      while (true)
      {
        let deltaTick = var1.readVarInt();
        var51.writeVarInt(deltaTick);
        let status = (var1.getArray()[(var29++)] & 255);
        let var65 = (status != var62);
        (var62 = (status & 15));
        if ((status == TrackLoader.JAG_END_OF_TRACK))
        {
          {
            var51.writeByte(TrackLoader.META);
          }
          var51.writeByte(TrackLoader.END_OF_TRACK);
          var51.writeByte(0);
          var51.writeLengthFromMark((var51.getOffset() - var61));
          continue;
          label361;
        }
        if ((status == TrackLoader.JAG_TEMPO))
        {
          {
            var51.writeByte(TrackLoader.META);
          }
          var51.writeByte(TrackLoader.TEMPO);
          var51.writeByte(3);
          var51.writeByte(var1.getArray()[(tempoOffset++)]);
          var51.writeByte(var1.getArray()[(tempoOffset++)]);
          var51.writeByte(var1.getArray()[(tempoOffset++)]);
        }
        else
        {
          (channel ^= (status >> 4));
          if ((var62 == TrackLoader.JAG_NOTE_ON))
          {
            if (var65)
            {
              var51.writeByte((TrackLoader.NOTE_ON + channel));
            }
            (var53 += var1.getArray()[(notesIndex++)]);
            (var54 += var1.getArray()[(notesOnIndex++)]);
            var51.writeByte((var53 & 127));
            var51.writeByte((var54 & 127));
          }
          else
          if ((var62 == TrackLoader.JAG_NOTE_OFF))
          {
            if (var65)
            {
              var51.writeByte((TrackLoader.NOTE_OFF + channel));
            }
            (var53 += var1.getArray()[(notesIndex++)]);
            (var55 += var1.getArray()[(notesOffIndex++)]);
            var51.writeByte((var53 & 127));
            var51.writeByte((var55 & 127));
          }
          else
          if ((var62 == TrackLoader.JAG_CONTROL_CHANGE))
          {
            if (var65)
            {
              var51.writeByte((TrackLoader.CONTROL_CHANGE + channel));
            }
            (controllerNumber = ((controllerNumber + var1.getArray()[(controlChangeIndex++)]) & 127));
            var51.writeByte(controllerNumber);
            let var66;
            if (((controllerNumber == TrackLoader.CONTROLLER_BANK_SELECT) || (controllerNumber == TrackLoader.CONTROLLER_BANK_SELECT_2)))
            {
              (var66 = var1.getArray()[(programChangeIndex++)]);
            }
            else
            if ((controllerNumber == TrackLoader.CONTROLLER_MODULATION_WHEEL))
            {
              (var66 = var1.getArray()[(modulationWheelOffset++)]);
            }
            else
            if ((controllerNumber == TrackLoader.CONTROLLER_MODULATION_WHEEL2))
            {
              (var66 = var1.getArray()[(modulationWheel2Offset++)]);
            }
            else
            if ((controllerNumber == TrackLoader.CONTROLLER_CHANNEL_VOLUME))
            {
              (var66 = var1.getArray()[(channelVolumeOffset++)]);
            }
            else
            if ((controllerNumber == TrackLoader.CONTROLLER_CHANNEL_VOLUME_2))
            {
              (var66 = var1.getArray()[(channelVolume2Offset++)]);
            }
            else
            if ((controllerNumber == TrackLoader.CONTROLLER_PAN))
            {
              (var66 = var1.getArray()[(panOffset++)]);
            }
            else
            if ((controllerNumber == TrackLoader.CONTROLLER_PAN_2))
            {
              (var66 = var1.getArray()[(pan2Offset++)]);
            }
            else
            if ((controllerNumber == TrackLoader.CONTROLLER_NON_REGISTERED_PARAMETER_NUMBER_MSB))
            {
              (var66 = var1.getArray()[(nonRegisteredMsbIndex++)]);
            }
            else
            if ((controllerNumber == TrackLoader.CONTROLLER_NON_REGISTERED_PARAMETER_NUMBER_LSB))
            {
              (var66 = var1.getArray()[(nonRegisteredLsbIndex++)]);
            }
            else
            if ((controllerNumber == TrackLoader.CONTROLLER_REGISTERED_PARAMETER_NUMBER_MSB))
            {
              (var66 = var1.getArray()[(registeredMsbIndex++)]);
            }
            else
            if ((controllerNumber == TrackLoader.CONTROLLER_REGISTERED_PARAMETER_NUMBER_LSB))
            {
              (var66 = var1.getArray()[(registeredLsbIndex++)]);
            }
            else
            if ((((((controllerNumber != TrackLoader.CONTROLLER_DAMPER_PEDAL) && (controllerNumber != TrackLoader.CONTROLLER_PORTAMENTO)) && (controllerNumber != TrackLoader.CONTROLLER_ALL_SOUND_OFF)) && (controllerNumber != TrackLoader.CONTROLLER_RESET_ALL_CONTROLLERS)) && (controllerNumber != TrackLoader.CONTROLLER_ALL_NOTES_OFF)))
            {
              (var66 = var1.getArray()[(otherIndex++)]);
            }
            else
            {
              (var66 = var1.getArray()[(commandsIndex++)]);
            }
            let var67 = (var66 + var59[controllerNumber]);
            (var59[controllerNumber] = var67);
            var51.writeByte((var67 & 127));
          }
          else
          if ((var62 == TrackLoader.JAG_PITCH_BEND))
          {
            if (var65)
            {
              var51.writeByte((TrackLoader.PITCH_WHEEL_CHANGE + channel));
            }
            (var56 += var1.getArray()[(pitchWheelLowIndex++)]);
            (var56 += (var1.getArray()[(pitchWheelHighIndex++)] << 7));
            var51.writeByte((var56 & 127));
            var51.writeByte(((var56 >> 7) & 127));
          }
          else
          if ((var62 == TrackLoader.JAG_CHANNEL_PRESSURE))
          {
            if (var65)
            {
              var51.writeByte((TrackLoader.CHANNEL_PRESSURE + channel));
            }
            (var57 += var1.getArray()[(channelPressureIndex++)]);
            var51.writeByte((var57 & 127));
          }
          else
          if ((var62 == TrackLoader.JAG_POLY_PRESSURE))
          {
            if (var65)
            {
              var51.writeByte((TrackLoader.POLYPHONIC_KEY_PRESSURE + channel));
            }
            (var53 += var1.getArray()[(notesIndex++)]);
            (var58 += var1.getArray()[(polyPressureIndex++)]);
            var51.writeByte((var53 & 127));
            var51.writeByte((var58 & 127));
          }
          else
          if ((var62 == TrackLoader.JAG_PROGRAM_CHANGE))
          {
            if (var65)
            {
              var51.writeByte((TrackLoader.PROGRAM_CHANGE + channel));
            }
            var51.writeByte(var1.getArray()[(programChangeIndex++)]);
          }
          else
          {
            throw new RuntimeException();
          }
        }
      }
    }
    (def.midi = var51.flip());
  }

}

