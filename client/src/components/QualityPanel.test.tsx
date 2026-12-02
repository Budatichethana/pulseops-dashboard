// @vitest-environment jsdom
import {cleanup,fireEvent,render,screen} from '@testing-library/react';
import {afterEach,describe,expect,it} from 'vitest';
import {QualityPanel} from './QualityPanel';
import type {DataIssue} from '../types';
afterEach(()=>cleanup());
describe('data-quality disclosure controls',()=>{it('expands a keyboard-focusable issue summary to reveal source rows',()=>{const issue:DataIssue={type:'suspected_service_label',severity:'warning',message:'Suspected October 19 service-label anomaly; retained without relabeling.',indexes:[151],records:[{date:'2026-10-19',service:'Payments-API',region:'ap-south-1',requests:588035,errors:737,p95_ms:46,cost_usd:147.03}]};render(<QualityPanel issues={[issue]} original={241} excluded={1}/>);const summary=screen.getByText('Suspected label anomaly').closest('summary')!;summary.focus();expect(document.activeElement).toBe(summary);const details=summary.parentElement as HTMLDetailsElement;expect(details.open).toBe(false);fireEvent.click(summary);expect(details.open).toBe(true);expect(screen.getByText('row 152')).toBeTruthy();});});
