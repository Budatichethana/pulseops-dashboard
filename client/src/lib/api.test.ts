import {afterEach,describe,expect,it,vi} from 'vitest';
import {getDashboard} from './api';
afterEach(()=>vi.unstubAllGlobals());
describe('dashboard API freshness',()=>{it('requests the selected raw service without using a cached response',async()=>{const fetchMock=vi.fn().mockResolvedValue({ok:true,json:async()=>({})});vi.stubGlobal('fetch',fetchMock);const controller=new AbortController();await getDashboard('Payments-API',controller.signal);expect(fetchMock).toHaveBeenCalledWith('/api/dashboard?service=Payments-API',{signal:controller.signal,cache:'no-store'});});});
