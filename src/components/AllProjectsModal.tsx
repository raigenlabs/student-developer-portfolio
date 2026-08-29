import { CollectionModal } from './modal/CollectionModal';
import { Project } from '../types';

interface AllProjectsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
}

export function AllProjectsModal({ isOpen, onClose, onSelectProject }: AllProjectsModalProps) {
  return (
    <CollectionModal
      isOpen={isOpen}
      type="projects"
      onClose={onClose}
      onSelectProject={onSelectProject}
    />
  );
}

