import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { NumberFormat } from '../../../../../tools/runtime/java/text/NumberFormat.js';
import { Locale } from '../../../../../tools/runtime/java/util/Locale.js';
import { Pattern } from '../../../../../tools/runtime/java/util/regex/Pattern.js';
import { Long } from '../../../../../tools/runtime/java/lang/Long.js';
import { Math } from '../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class QuantityFormatter {
  static __f_SUFFIXES_done = false;
  static get SUFFIXES() {
    if (!QuantityFormatter.__f_SUFFIXES_done) { QuantityFormatter.__f_SUFFIXES_done = true; QuantityFormatter.__f_SUFFIXES = ["", "K", "M", "B"]; }
    return QuantityFormatter.__f_SUFFIXES;
  }
  static set SUFFIXES(v) { QuantityFormatter.__f_SUFFIXES = v; QuantityFormatter.__f_SUFFIXES_done = true; }
  static __f_SUFFIX_PATTERN_done = false;
  static get SUFFIX_PATTERN() {
    if (!QuantityFormatter.__f_SUFFIX_PATTERN_done) { QuantityFormatter.__f_SUFFIX_PATTERN_done = true; QuantityFormatter.__f_SUFFIX_PATTERN = Pattern.compile("^-?[0-9,.]+([a-zA-Z]?)$"); }
    return QuantityFormatter.__f_SUFFIX_PATTERN;
  }
  static set SUFFIX_PATTERN(v) { QuantityFormatter.__f_SUFFIX_PATTERN = v; QuantityFormatter.__f_SUFFIX_PATTERN_done = true; }
  static __f_NUMBER_FORMATTER_done = false;
  static get NUMBER_FORMATTER() {
    if (!QuantityFormatter.__f_NUMBER_FORMATTER_done) { QuantityFormatter.__f_NUMBER_FORMATTER_done = true; QuantityFormatter.__f_NUMBER_FORMATTER = NumberFormat.getInstance(Locale.ENGLISH); }
    return QuantityFormatter.__f_NUMBER_FORMATTER;
  }
  static set NUMBER_FORMATTER(v) { QuantityFormatter.__f_NUMBER_FORMATTER = v; QuantityFormatter.__f_NUMBER_FORMATTER_done = true; }
  static __f_DECIMAL_FORMATTER;
  static get DECIMAL_FORMATTER() {
    QuantityFormatter.__clinit();
    return QuantityFormatter.__f_DECIMAL_FORMATTER;
  }
  static set DECIMAL_FORMATTER(v) { QuantityFormatter.__clinit(); QuantityFormatter.__f_DECIMAL_FORMATTER = v; }
  static __f_PRECISE_DECIMAL_FORMATTER;
  static get PRECISE_DECIMAL_FORMATTER() {
    QuantityFormatter.__clinit();
    return QuantityFormatter.__f_PRECISE_DECIMAL_FORMATTER;
  }
  static set PRECISE_DECIMAL_FORMATTER(v) { QuantityFormatter.__clinit(); QuantityFormatter.__f_PRECISE_DECIMAL_FORMATTER = v; }

  static __clinitDone = false;
  static __clinit() {
    if (QuantityFormatter.__clinitDone) return;
    QuantityFormatter.__clinitDone = true;
    (QuantityFormatter.DECIMAL_FORMATTER = new DecimalFormat("#,###.#", DecimalFormatSymbols.getInstance(Locale.ENGLISH)));
    QuantityFormatter.DECIMAL_FORMATTER.setRoundingMode(RoundingMode.FLOOR);
    (QuantityFormatter.PRECISE_DECIMAL_FORMATTER = new DecimalFormat("#,###.###", DecimalFormatSymbols.getInstance(Locale.ENGLISH)));
    QuantityFormatter.PRECISE_DECIMAL_FORMATTER.setRoundingMode(RoundingMode.FLOOR);
  }

  static quantityToStackSize(quantity) {
    QuantityFormatter.__clinit();
    if ((quantity < 0))
    {
      return ("-" + QuantityFormatter.quantityToStackSize(((quantity == Long.MIN_VALUE) ? Long.MAX_VALUE : (-quantity))));
    }
    else
    if ((quantity < 10000))
    {
      return QuantityFormatter.NUMBER_FORMATTER.format(quantity);
    }
    let suffix = QuantityFormatter.SUFFIXES[0];
    let divideBy = 1;
    for (let i = (QuantityFormatter.SUFFIXES.length - 1); (i >= 0); (i--))
    {
      (divideBy = Math.pow(10, (i * 3)));
      if (((quantity / divideBy) >= 1))
      {
        (suffix = QuantityFormatter.SUFFIXES[i]);
        break;
      }
    }
    let formattedString = QuantityFormatter.NUMBER_FORMATTER.format((quantity / divideBy));
    (formattedString = ((formattedString.length > 4) ? formattedString.substring(0, 4) : formattedString));
    return ((formattedString.endsWith(".") ? formattedString.substring(0, 3) : formattedString) + suffix);
  }

  static quantityToRSDecimalStack(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'number') return QuantityFormatter.quantityToRSDecimalStack$1(...__args);
    }
    if (__args.length === 2) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'boolean') return QuantityFormatter.quantityToRSDecimalStack$2(...__args);
    }
  }

  static quantityToRSDecimalStack$1(quantity) {
    QuantityFormatter.__clinit();
    return QuantityFormatter.quantityToRSDecimalStack(quantity, false);
  }

  static quantityToRSDecimalStack$2(quantity, precise) {
    QuantityFormatter.__clinit();
    let quantityStr = String.valueOf(quantity);
    if ((quantityStr.length <= 4))
    {
      return quantityStr;
    }
    let power = ((Math.log10(quantity)) | 0);
    let format = ((precise && (power >= 6)) ? QuantityFormatter.PRECISE_DECIMAL_FORMATTER : QuantityFormatter.DECIMAL_FORMATTER);
    return (format.format((quantity / Math.pow(10, ((Math.trunc(power / 3)) * 3)))) + QuantityFormatter.SUFFIXES[(Math.trunc(power / 3))]);
  }

  static parseQuantity(string) {
    QuantityFormatter.__clinit();
    let multiplier = QuantityFormatter.getMultiplier(string);
    let parsedValue = QuantityFormatter.NUMBER_FORMATTER.parse(string).floatValue();
    return (parsedValue * multiplier);
  }

  static formatNumber(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'number') return QuantityFormatter.formatNumber$1(...__args);
      if (typeof __args[0] === 'number') return QuantityFormatter.formatNumber$1(...__args);
    }
  }

  static formatNumber$1(number) {
    QuantityFormatter.__clinit();
    return QuantityFormatter.NUMBER_FORMATTER.format(number);
  }

  static formatNumber$1(number) {
    QuantityFormatter.__clinit();
    return QuantityFormatter.NUMBER_FORMATTER.format(number);
  }

  static getMultiplier(string) {
    QuantityFormatter.__clinit();
    let suffix;
    let matcher = QuantityFormatter.SUFFIX_PATTERN.matcher(string);
    if (matcher.find())
    {
      (suffix = matcher.group(1));
    }
    else
    {
      throw new ParseException((string + " does not resemble a properly formatted stack."), (string.length - 1));
    }
    if ((!__eq(suffix, "")))
    {
      for (let i = 1; (i < QuantityFormatter.SUFFIXES.length); (i++))
      {
        if (__eq(QuantityFormatter.SUFFIXES[i], suffix.toUpperCase()))
        {
          return ((Math.pow(10, (i * 3))) | 0);
        }
      }
      throw new ParseException(("Invalid Suffix: " + suffix), (string.length - 1));
    }
    else
    {
      return 1;
    }
  }

}

