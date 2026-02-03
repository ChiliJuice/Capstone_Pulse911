// Modal component
class Modal {
    static show(options) {
        const modalHTML = `
            <div class="modal fade" id="customModal" tabindex="-1">
                <div class="modal-dialog">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title">${options.title || 'Modal'}</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            ${options.content || ''}
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                            ${options.confirmButton ? `<button type="button" class="btn btn-primary" id="modalConfirmBtn">${options.confirmButton}</button>` : ''}
                        </div>
                    </div>
                </div>
            </div>
        `;

        document.body.insertAdjacentHTML('beforeend', modalHTML);

        const modal = new bootstrap.Modal(document.getElementById('customModal'));
        modal.show();

        // Handle confirm button
        if (options.onConfirm) {
            document.getElementById('modalConfirmBtn').addEventListener('click', () => {
                options.onConfirm();
                modal.hide();
            });
        }

        // Remove modal from DOM after hiding
        document.getElementById('customModal').addEventListener('hidden.bs.modal', () => {
            document.getElementById('customModal').remove();
        });
    }
}

export default Modal;