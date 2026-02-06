import { validateDocument } from "..";

export const validateDocuments = (
  front: File | null,
  back: File | null
): { front: string | null; back: string | null } => {
  return {
    front: validateDocument(front, 'frente del documento'),
    back: validateDocument(back, 'reverso del documento')
  };
};
