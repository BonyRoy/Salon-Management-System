import { useState } from 'react';
import type { FormEvent } from 'react';
import { toast } from 'react-toastify';
import ConfirmModal from '../user-management/ConfirmModal';
import PreviewModal from '../user-management/PreviewModal';
import FormModal from './FormModal';
import { createId } from './types';
import type { BannerSlide } from './types';

type BannerManagerProps = {
  banners: BannerSlide[];
  onChange: (banners: BannerSlide[]) => void;
};

const BannerManager = ({ banners, onChange }: BannerManagerProps) => {
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<BannerSlide | null>(null);
  const [imageUrl, setImageUrl] = useState('');
  const [label, setLabel] = useState('');
  const [pendingDelete, setPendingDelete] = useState<BannerSlide | null>(null);
  const [preview, setPreview] = useState<BannerSlide | null>(null);

  const openAdd = () => {
    setEditing(null);
    setImageUrl('');
    setLabel('');
    setFormOpen(true);
  };

  const openEdit = (banner: BannerSlide) => {
    setEditing(banner);
    setImageUrl(banner.imageUrl);
    setLabel(banner.label);
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditing(null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextUrl = imageUrl.trim();
    const nextLabel = label.trim() || `Banner ${banners.length + 1}`;

    if (!nextUrl) {
      toast.error('Image URL is required.');
      return;
    }

    if (editing) {
      onChange(
        banners.map((banner) =>
          banner.id === editing.id
            ? { ...banner, imageUrl: nextUrl, label: nextLabel }
            : banner,
        ),
      );
      toast.success('Banner updated.');
    } else {
      onChange([
        ...banners,
        { id: createId('ban'), imageUrl: nextUrl, label: nextLabel },
      ]);
      toast.success('Banner added.');
    }

    closeForm();
  };

  return (
    <section className="um-section">
      <div className="svc-section-head">
        <div>
          <h3 className="um-section-title">Carousel banners</h3>
          <p className="um-section-hint">
            Maintain trending offer carousel images shown on the home page.
          </p>
        </div>
        <button type="button" className="btn btn-primary um-btn" onClick={openAdd}>
          Add banner
        </button>
      </div>

      {banners.length === 0 ? (
        <div className="um-empty">No banners yet. Add a carousel image.</div>
      ) : (
        <ul className="svc-banner-grid">
          {banners.map((banner) => (
            <li key={banner.id} className="svc-banner-card">
              <button
                type="button"
                className="svc-banner-thumb"
                onClick={() => setPreview(banner)}
              >
                <img src={banner.imageUrl} alt={banner.label} />
              </button>
              <div className="svc-banner-meta">
                <strong>{banner.label}</strong>
                <small>{banner.imageUrl}</small>
              </div>
              <div className="um-row-actions">
                <button
                  type="button"
                  className="um-action-btn um-action-btn--edit"
                  onClick={() => openEdit(banner)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="um-action-btn um-action-btn--delete"
                  onClick={() => setPendingDelete(banner)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <FormModal
        open={formOpen}
        title={editing ? 'Edit banner' : 'Add banner'}
        onClose={closeForm}
      >
        <form className="um-form" onSubmit={handleSubmit}>
          <div className="um-form-grid">
            <label className="um-field um-field--full">
              <span>Label</span>
              <input
                type="text"
                value={label}
                onChange={(event) => setLabel(event.target.value)}
                placeholder="Independence Day Offer"
              />
            </label>
            <label className="um-field um-field--full">
              <span>Image URL / path</span>
              <input
                type="text"
                value={imageUrl}
                onChange={(event) => setImageUrl(event.target.value)}
                placeholder="/carosoul/IMG_9195.jpg"
                required
              />
            </label>
          </div>
          <div className="um-form-actions">
            <button type="submit" className="btn btn-primary um-btn">
              {editing ? 'Save banner' : 'Add banner'}
            </button>
            <button type="button" className="btn um-btn um-btn-ghost" onClick={closeForm}>
              Cancel
            </button>
          </div>
        </form>
      </FormModal>

      <ConfirmModal
        open={Boolean(pendingDelete)}
        title="Delete banner?"
        message={`Remove ${pendingDelete?.label ?? 'this banner'} from the carousel?`}
        confirmLabel="Delete"
        tone="danger"
        onConfirm={() => {
          if (!pendingDelete) return;
          onChange(banners.filter((banner) => banner.id !== pendingDelete.id));
          toast.success('Banner deleted.');
          setPendingDelete(null);
        }}
        onCancel={() => setPendingDelete(null)}
      />

      <PreviewModal
        open={Boolean(preview)}
        title={preview?.label ?? 'Banner'}
        imageSrc={preview?.imageUrl}
        onClose={() => setPreview(null)}
      />
    </section>
  );
};

export default BannerManager;
