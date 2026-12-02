import {describe,it,expect} from 'vitest';
import {formatErrorRateTick} from './UsageChart';
describe('error-rate axis formatting',()=>{it('converts fractional rates to readable percentages',()=>{expect(formatErrorRateTick(0.003754)).toBe('0.38%');expect(formatErrorRateTick(0.0008)).toBe('0.08%');expect(formatErrorRateTick(null)).toBe('—');});});
