function ContactModal({ item, onClose }) {
    if (!item) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">

            <div className="bg-white p-6 rounded-xl shadow-xl w-96">

                <h2 className="text-2xl font-bold mb-4">
                    Contact Information
                </h2>

                <p className="mb-2">
                    <strong>Item:</strong> {item.name}
                </p>

                <p className="mb-4">
                    <strong>Contact:</strong> {item.contact}
                </p>

                <button
                    onClick={onClose}
                    className="w-full bg-red-500 text-white py-2 rounded-lg"
                >
                    Close
                </button>

            </div>

        </div>
    );
}

export default ContactModal;