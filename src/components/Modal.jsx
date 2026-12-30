import { useAppStore } from '../stores/useAppStore';
import * as S from './Modal.styles';

export default function Modal({ children, title, isPending }) {
  const closeModal = useAppStore((state) => state.closeModal);

  return (
    <>
      <S.ModalBackdrop
        onClick={() => {
          if (isPending) {
            alert('음식점 정보를 추가중입니다.');
            return;
          }
          closeModal();
        }}
      />
      <S.ModalContainer>
        <S.ModalTitle>{title}</S.ModalTitle>
        {children}
      </S.ModalContainer>
    </>
  );
}
