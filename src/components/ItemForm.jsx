import { useState } from "react";

function ItemForm({
    title,
    locationPlaceholder,
    submitMessage,
    dateLabel
}) {
    const [name, setName] = useState("");
    const [location, setLocation] = useState("");
    const [category, setCategory] = useState("");
    const [image, setImage] = useState(null);
    const [description, setDescription] = useState("");
    const [contact, setContact] = useState("");
    const [date, setDate] = useState("");

    function convertToBase64(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();

            reader.readAsDataURL(file);

            reader.onload = () => resolve(reader.result);

            reader.onerror = (error) => reject(error);
        });
    }

    async function handleSubmit(e) {
        e.preventDefault();

        if (!name || !category || !location) {
            alert("Please fill all required fields");
            return;
        }

        let imageData = null;

        if (image) {
            imageData = await convertToBase64(image);
        }

        const newItem = {
            id: Date.now(),
            name,
            category,
            status: title.includes("Lost")
                ? "Lost"
                : "Found",
            location,
            description,
            contact,
            date,
            image: imageData,
        };

        const existingItems =
            JSON.parse(localStorage.getItem("items")) || [];

        const updatedItems = [
            ...existingItems,
            newItem
        ];

        localStorage.setItem(
            "items",
            JSON.stringify(updatedItems)
        );

        alert(submitMessage);

        setName("");
        setLocation("");
        setCategory("");
        setImage(null);
        setDescription("");
        setContact("");
        setDate("");
    }

    return (
        <div className="max-w-3xl mx-auto px-6 py-10">

            <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-8">

                <h1 className="text-4xl font-bold text-slate-800">
                    {title}
                </h1>

                <p className="text-slate-500 mt-2 mb-8">
                    Fill in the details below to help identify the item.
                </p>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                >

                    {/* Item Name */}
                    <div>
                        <label className="block mb-2 font-medium text-slate-700">
                            Item Name
                        </label>

                        <input
                            type="text"
                            placeholder="Enter item name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="
                                w-full
                                border
                                border-slate-300
                                p-3
                                rounded-xl
                                focus:outline-none
                                focus:ring-2
                                focus:ring-emerald-500
                            "
                        />
                    </div>

                    {/* Category */}
                    <div>
                        <label className="block mb-2 font-medium text-slate-700">
                            Category
                        </label>

                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="
                                w-full
                                border
                                border-slate-300
                                p-3
                                rounded-xl
                                focus:outline-none
                                focus:ring-2
                                focus:ring-emerald-500
                            "
                        >
                            <option value="">
                                Select Category
                            </option>

                            <option value="Electronics">
                                Electronics
                            </option>

                            <option value="Bottle">
                                Bottle
                            </option>

                            <option value="Documents">
                                Documents
                            </option>

                            <option value="Bag">
                                Bag
                            </option>

                            <option value="Other">
                                Other
                            </option>
                        </select>
                    </div>

                    {/* Location */}
                    <div>
                        <label className="block mb-2 font-medium text-slate-700">
                            Location
                        </label>

                        <input
                            type="text"
                            placeholder={locationPlaceholder}
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            className="
                                w-full
                                border
                                border-slate-300
                                p-3
                                rounded-xl
                                focus:outline-none
                                focus:ring-2
                                focus:ring-emerald-500
                            "
                        />
                    </div>

                    {/* Image Upload */}
                    <div>
                        <label className="block mb-2 font-medium text-slate-700">
                            Upload Image
                        </label>

                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) =>
                                setImage(e.target.files[0])
                            }
                            className="
                                w-full
                                border
                                border-slate-300
                                p-3
                                rounded-xl
                            "
                        />
                    </div>

                    {/* Preview */}
                    {image && (
                        <div className="bg-slate-100 rounded-xl p-4">
                            <img
                                src={URL.createObjectURL(image)}
                                alt="Preview"
                                className="
                                    w-full
                                    h-64
                                    object-contain
                                    rounded-xl
                                "
                            />
                        </div>
                    )}

                    {/* Description */}
                    <div>
                        <label className="block mb-2 font-medium text-slate-700">
                            Description
                        </label>

                        <textarea
                            rows="4"
                            placeholder="Describe the item..."
                            value={description}
                            onChange={(e) =>
                                setDescription(e.target.value)
                            }
                            className="
                                w-full
                                border
                                border-slate-300
                                p-3
                                rounded-xl
                                focus:outline-none
                                focus:ring-2
                                focus:ring-emerald-500
                            "
                        />
                    </div>

                    {/* Date */}
                    <div>
                        <label className="block mb-2 font-medium text-slate-700">
                            {dateLabel}
                        </label>

                        <input
                            type="date"
                            value={date}
                            onChange={(e) =>
                                setDate(e.target.value)
                            }
                            className="
                                w-full
                                border
                                border-slate-300
                                p-3
                                rounded-xl
                                focus:outline-none
                                focus:ring-2
                                focus:ring-emerald-500
                            "
                        />
                    </div>

                    {/* Contact */}
                    <div>
                        <label className="block mb-2 font-medium text-slate-700">
                            Contact Number
                        </label>

                        <input
                            type="tel"
                            placeholder="Enter contact number"
                            value={contact}
                            onChange={(e) =>
                                setContact(e.target.value)
                            }
                            className="
                                w-full
                                border
                                border-slate-300
                                p-3
                                rounded-xl
                                focus:outline-none
                                focus:ring-2
                                focus:ring-emerald-500
                            "
                        />
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        className="
                            w-full
                            bg-emerald-600
                            text-white
                            py-3
                            rounded-xl
                            font-semibold
                            transition-all
                            duration-300
                            hover:bg-emerald-700
                            hover:scale-[1.02]
                        "
                    >
                        Submit Report
                    </button>

                </form>

            </div>
        </div>
    );
}

export default ItemForm;