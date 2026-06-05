import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addBlog, updateBlog } from './blogSlice'

const fileToDataUrl = (file) => new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve({
        id: crypto.randomUUID(),
        name: file.name,
        src: reader.result,
    })
    reader.onerror = () => reject(new Error(`Failed to read ${file.name}`))
    reader.readAsDataURL(file)
})

const readFilesAsDataUrls = async (files) => Promise.all(Array.from(files).map(fileToDataUrl))

const BlogForm = ({ existingBlog, onSave }) => {
    const [title, setTitle] = useState(existingBlog ? existingBlog.title : '')
    const [content, setContent] = useState(existingBlog ? existingBlog.content : '')
    const [images, setImages] = useState(existingBlog?.images ?? [])
    const [stickers, setStickers] = useState(existingBlog?.stickers ?? [])
    const dispatch = useDispatch()

    const handleFileChange = async (event, setter) => {
        const nextFiles = event.target.files
        if (!nextFiles?.length) return

        const uploadedFiles = await readFilesAsDataUrls(nextFiles)
        setter((currentFiles) => [...currentFiles, ...uploadedFiles])
        event.target.value = ''
    }

    const removeAsset = (assetId, setter) => {
        setter((currentFiles) => currentFiles.filter((asset) => asset.id !== assetId))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!title.trim() || !content.trim()) return

        if (existingBlog) {
            dispatch(updateBlog({ id: existingBlog.id, title, content, images, stickers }))
        } else {
            dispatch(addBlog({ title, content, images, stickers }))
        }
        setTitle('')
        setContent('')
        setImages([])
        setStickers([])
        if (onSave) onSave()
    }

    return (
        <form className="blog-form" onSubmit={handleSubmit}>
            <label className="field">
                <span>Title</span>
                <input
                    type="text"
                    placeholder="A headline that earns the click"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
            </label>

            <label className="field">
                <span>Content</span>
                <textarea
                    placeholder="Write the core of your post here"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    rows="7"
                />
            </label>

            <div className="upload-grid">
                <label className="field upload-field">
                    <span>Images</span>
                    <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={(event) => handleFileChange(event, setImages)}
                    />
                    <small>Add cover art, screenshots, or inline visuals.</small>
                </label>

                <label className="field upload-field">
                    <span>Stickers</span>
                    <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={(event) => handleFileChange(event, setStickers)}
                    />
                    <small>Upload transparent PNGs, icons, or sticker packs.</small>
                </label>
            </div>

            {images.length > 0 && (
                <div className="asset-group">
                    <div className="asset-group-header">
                        <span>Image previews</span>
                    </div>
                    <div className="asset-strip">
                        {images.map((image) => (
                            <div className="asset-chip asset-chip-large" key={image.id}>
                                <img src={image.src} alt={image.name} />
                                <button
                                    className="asset-remove"
                                    type="button"
                                    onClick={() => removeAsset(image.id, setImages)}
                                >
                                    Remove
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {stickers.length > 0 && (
                <div className="asset-group">
                    <div className="asset-group-header">
                        <span>Sticker previews</span>
                    </div>
                    <div className="asset-strip">
                        {stickers.map((sticker) => (
                            <div className="asset-chip" key={sticker.id}>
                                <img src={sticker.src} alt={sticker.name} />
                                <button
                                    className="asset-remove"
                                    type="button"
                                    onClick={() => removeAsset(sticker.id, setStickers)}
                                >
                                    Remove
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <button className="primary-button" type="submit">
                {existingBlog ? 'Update Blog' : 'Add Blog'}
            </button>
        </form>
    )
}

export default BlogForm
