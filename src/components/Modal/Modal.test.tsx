import { render, screen, waitFor } from '@testing-library/react';
import { StyledEngineProvider } from '@mui/material';
import { ModalComponent } from './Modal';
import { ModalContext } from '@/App';

const mockModalContext = {
  isOpenModal: true,
  handleModalClose: jest.fn(),
  handleModalOpen: jest.fn(),
  setModalBody: jest.fn(),
};

jest.mock('@mui/material', () => {
  const originalModule = jest.requireActual('@mui/material');
  return {
    ...originalModule,
    useMediaQuery: jest.fn().mockReturnValue(false),
  };
});

describe('-> Тест компонента Modal', () => {
  test('Модальное окно выводится на экран с дочерним элементом', async () => {
    render(
      <ModalContext.Provider value={mockModalContext}>
        <StyledEngineProvider injectFirst>
          <ModalComponent open={true}>
            <div>Дочерний компонент</div>
          </ModalComponent>
        </StyledEngineProvider>
      </ModalContext.Provider>
    );

    await waitFor(() => {
      expect(screen.queryByText(/Дочерний компонент/)).toBeInTheDocument();
    });
  });
});
