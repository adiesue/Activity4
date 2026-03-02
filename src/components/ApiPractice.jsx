import { useState, useEffect } from 'react'
import axios from 'axios'
import './ApiPractice.css'

const API_URL = 'https://jsonplaceholder.typicode.com/posts'

function ApiPractice() {
    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    // Form state
    const [formTitle, setFormTitle] = useState('')
    const [formBody, setFormBody] = useState('')

    // Edit state
    const [editingId, setEditingId] = useState(null)

    // Action states
    const [actionStatus, setActionStatus] = useState(null)
    // { type: 'submitting' | 'success' | 'error' | 'updating' | 'deleting' | 'deleteSuccess' | 'deleteError', message: '' }

    useEffect(() => {
        document.title = 'API Functionality'
        fetchPosts()
    }, [])

    const showStatus = (type, message, autoClear = true) => {
        setActionStatus({ type, message })
        if (autoClear) {
            setTimeout(() => setActionStatus(null), 3000)
        }
    }

    // ── GET ──────────────────────────────────────────────────────────────────
    const fetchPosts = async () => {
        setLoading(true)
        setError(null)
        try {
            const res = await axios.get(`${API_URL}?_limit=10`)
            setPosts(res.data)
        } catch (err) {
            setError('Failed to load posts. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    // ── POST ─────────────────────────────────────────────────────────────────
    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!formTitle.trim() || !formBody.trim()) {
            showStatus('error', 'Both title and body are required.')
            return
        }
        showStatus('submitting', 'Submitting post…', false)
        try {
            const res = await axios.post(API_URL, {
                title: formTitle.trim(),
                body: formBody.trim(),
                userId: 1,
            })
            const newPost = { ...res.data, id: Date.now() }
            setPosts((prev) => [newPost, ...prev])
            setFormTitle('')
            setFormBody('')
            showStatus('success', 'Post submitted successfully!')
        } catch {
            showStatus('error', 'Failed to submit post. Please try again.')
        }
    }

    // ── PUT ──────────────────────────────────────────────────────────────────
    const handleEdit = (post) => {
        setEditingId(post.id)
        setFormTitle(post.title)
        setFormBody(post.body)
        setActionStatus(null)
        document.getElementById('api-form')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }

    const handleUpdate = async (e) => {
        e.preventDefault()
        if (!formTitle.trim() || !formBody.trim()) {
            showStatus('error', 'Both title and body are required.')
            return
        }
        showStatus('updating', 'Updating post…', false)
        try {
            await axios.put(`${API_URL}/${editingId}`, {
                title: formTitle.trim(),
                body: formBody.trim(),
                userId: 1,
            })
            setPosts((prev) =>
                prev.map((p) =>
                    p.id === editingId ? { ...p, title: formTitle.trim(), body: formBody.trim() } : p
                )
            )
            setEditingId(null)
            setFormTitle('')
            setFormBody('')
            showStatus('success', 'Post updated successfully!')
        } catch {
            showStatus('error', 'Failed to update post. Please try again.')
        }
    }

    const handleCancelEdit = () => {
        setEditingId(null)
        setFormTitle('')
        setFormBody('')
        setActionStatus(null)
    }

    // ── DELETE ───────────────────────────────────────────────────────────────
    const handleDelete = async (id) => {
        showStatus('deleting', `Deleting post #${id}…`, false)
        try {
            await axios.delete(`${API_URL}/${id}`)
            setPosts((prev) => prev.filter((p) => p.id !== id))
            showStatus('deleteSuccess', 'Post deleted successfully!')
        } catch {
            showStatus('error', 'Failed to delete post. Please try again.')
        }
    }

    // ── Render Helpers ───────────────────────────────────────────────────────
    const renderToast = () => {
        if (!actionStatus) return null
        const map = {
            submitting: { cls: 'toast-info', icon: '⏳', text: actionStatus.message },
            success: { cls: 'toast-success', icon: '✅', text: actionStatus.message },
            error: { cls: 'toast-error', icon: '❌', text: actionStatus.message },
            updating: { cls: 'toast-info', icon: '⏳', text: actionStatus.message },
            deleting: { cls: 'toast-info', icon: '⏳', text: actionStatus.message },
            deleteSuccess: { cls: 'toast-success', icon: '✅', text: actionStatus.message },
            deleteError: { cls: 'toast-error', icon: '❌', text: actionStatus.message },
        }
        const t = map[actionStatus.type]
        if (!t) return null
        return (
            <div className={`toast ${t.cls}`}>
                <span>{t.icon}</span>
                <span>{t.text}</span>
            </div>
        )
    }

    return (
        <div className="api-practice">
            <div className="page-header">
                <h1>🌐 API Practice</h1>
                <p>CRUD operations using Axios and JSONPlaceholder</p>
            </div>

            {renderToast()}

            {/* ── Form ── */}
            <div className="api-card" id="api-form">
                <h2>{editingId ? '✏️ Edit Post' : '➕ Add New Post'}</h2>
                <form onSubmit={editingId ? handleUpdate : handleSubmit}>
                    <div className="form-group">
                        <label>Title</label>
                        <input
                            type="text"
                            placeholder="Post title"
                            value={formTitle}
                            onChange={(e) => setFormTitle(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label>Body</label>
                        <textarea
                            placeholder="Post body…"
                            rows={4}
                            value={formBody}
                            onChange={(e) => setFormBody(e.target.value)}
                        />
                    </div>
                    <div className="btn-row">
                        {editingId ? (
                            <>
                                <button type="submit" className="btn btn-primary">
                                    {actionStatus?.type === 'updating' ? 'Updating…' : 'Update Post'}
                                </button>
                                <button type="button" className="btn btn-secondary" onClick={handleCancelEdit}>
                                    Cancel
                                </button>
                            </>
                        ) : (
                            <button type="submit" className="btn btn-primary">
                                {actionStatus?.type === 'submitting' ? 'Submitting…' : 'Submit Post'}
                            </button>
                        )}
                    </div>
                </form>
            </div>

            {/* ── Posts Table ── */}
            <div className="api-card">
                <div className="table-header">
                    <h2>📋 Posts</h2>
                    <button className="btn btn-ghost" onClick={fetchPosts}>↺ Refresh</button>
                </div>

                {loading && (
                    <div className="loading-state">
                        <div className="spinner" />
                        <span>Loading posts…</span>
                    </div>
                )}

                {error && !loading && (
                    <div className="error-state">
                        <span>⚠️ {error}</span>
                        <button className="btn btn-primary" onClick={fetchPosts}>Retry</button>
                    </div>
                )}

                {!loading && !error && (
                    <div className="table-wrapper">
                        <table className="posts-table">
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Title</th>
                                    <th>Body</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {posts.map((post) => (
                                    <tr key={post.id} className={editingId === post.id ? 'row-editing' : ''}>
                                        <td className="td-id">{post.id}</td>
                                        <td className="td-title">{post.title}</td>
                                        <td className="td-body">{post.body}</td>
                                        <td className="td-actions">
                                            <button
                                                className="btn btn-edit"
                                                onClick={() => handleEdit(post)}
                                                disabled={actionStatus?.type === 'deleting'}
                                            >
                                                Edit
                                            </button>
                                            <button
                                                className="btn btn-delete"
                                                onClick={() => handleDelete(post.id)}
                                                disabled={actionStatus?.type === 'deleting'}
                                            >
                                                {actionStatus?.type === 'deleting' ? '…' : 'Delete'}
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    )
}

export default ApiPractice
