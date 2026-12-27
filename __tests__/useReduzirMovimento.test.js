import { act, renderHook, waitFor } from '@testing-library/react-native';
import { AccessibilityInfo } from 'react-native';

import { useReduzirMovimento } from '../src/hooks/useReduzirMovimento';

describe('useReduzirMovimento', () => {
  let ouvinte;

  beforeEach(() => {
    jest
      .spyOn(AccessibilityInfo, 'isReduceMotionEnabled')
      .mockResolvedValue(true);
    jest
      .spyOn(AccessibilityInfo, 'addEventListener')
      .mockImplementation((_evento, funcao) => {
        ouvinte = funcao;
        return { remove: jest.fn() };
      });
  });

  it('lê a preferência do sistema e acompanha mudanças', async () => {
    const { result } = await renderHook(() => useReduzirMovimento());

    await waitFor(() => expect(result.current).toBe(true));

    await act(async () => ouvinte(false));
    expect(result.current).toBe(false);
  });
});
