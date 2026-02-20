import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Modal, Button, Form, Container, Row, Col, Card, Table, InputGroup, Alert, Badge, Pagination } from 'react-bootstrap';
import api from '../api';
import '../App.css';

const Dashboard = () => {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalUsers, setTotalUsers] = useState(0);
    const [sort, setSort] = useState({ field: 'id', order: 'ASC' });
    const [isLoaded, setIsLoaded] = useState(false);

    // Modal state
    const [showModal, setShowModal] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [formData, setFormData] = useState({ id: null, name: '', email: '', password: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const navigate = useNavigate();

    useEffect(() => {
        // Trigger animations on component mount
        setIsLoaded(true);
    }, []);

    const fetchUsers = useCallback(async () => {
        try {
            const res = await api.get(`/users?page=${page}&limit=5&search=${search}&sortBy=${sort.field}&sortOrder=${sort.order}`);
            setUsers(res.data.users);
            setTotalPages(res.data.totalPages);
            setTotalUsers(res.data.totalUsers || res.data.users.length * res.data.totalPages);
        } catch (err) {
            if (err.response?.status === 401) {
                localStorage.removeItem('token');
                navigate('/');
            }
        }
    }, [page, search, sort, navigate]);

    useEffect(() => {
        const delayDebounce = setTimeout(() => { fetchUsers(); }, 300);
        return () => clearTimeout(delayDebounce);
    }, [fetchUsers]);

    const handleSort = (field) => {
        const order = sort.field === field && sort.order === 'ASC' ? 'DESC' : 'ASC';
        setSort({ field, order });
    };

    const handleDelete = async (id) => {
        if(window.confirm("Are you sure?")) {
            await api.delete(`/users/${id}`);
            fetchUsers();
        }
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            if (isEdit) {
                await api.put(`/users/${formData.id}`, formData);
            } else {
                await api.post('/users', formData);
            }
            setShowModal(false);
            fetchUsers();
        } catch (err) {
            alert(err.response?.data?.message || "Error saving user");
        } finally {
            setIsSubmitting(false);
        }
    };

    const openModal = (user = null) => {
        setIsEdit(!!user);
        setFormData(user ? { ...user, password: '' } : { id: null, name: '', email: '', password: '' });
        setShowModal(true);
    };

    const logout = () => {
        localStorage.removeItem('token');
        navigate('/');
    };

    return (
        <div style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
            minHeight: '100vh',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Animated background elements */}
            <div style={{
                position: 'absolute',
                top: '5%',
                left: '5%',
                width: '300px',
                height: '300px',
                background: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '50%',
                animation: 'float 8s ease-in-out infinite'
            }}></div>
            <div style={{
                position: 'absolute',
                bottom: '5%',
                right: '5%',
                width: '250px',
                height: '250px',
                background: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '50%',
                animation: 'float 10s ease-in-out infinite reverse'
            }}></div>
            <div style={{
                position: 'absolute',
                top: '40%',
                right: '15%',
                width: '150px',
                height: '150px',
                background: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '50%',
                animation: 'float 9s ease-in-out infinite'
            }}></div>
            <div style={{
                position: 'absolute',
                bottom: '30%',
                left: '20%',
                width: '200px',
                height: '200px',
                background: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '50%',
                animation: 'float 7s ease-in-out infinite reverse'
            }}></div>

            <Container fluid className="py-4 px-2 px-md-4" style={{
                minHeight: '100vh',
                backdropFilter: 'blur(10px)',
                position: 'relative',
                zIndex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}>
                <Container style={{ maxWidth: '1200px', width: '100%' }}>
                    {/* Header */}
                    <Row className="mb-4 justify-content-center">
                        <Col xs={12} md={10} lg={8} xl={6}>
                            <Card
                                className={`shadow-lg border-0 ${isLoaded ? 'fade-in' : ''}`}
                                style={{
                                    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.9) 100%)',
                                    backdropFilter: 'blur(20px)',
                                    border: '1px solid rgba(255, 255, 255, 0.2)',
                                    transform: isLoaded ? 'translateY(0)' : 'translateY(30px)',
                                    opacity: isLoaded ? 1 : 0,
                                    transition: 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
                                }}
                            >
                                <Card.Body className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center py-4">
                                    <div className="mb-3 mb-sm-0">
                                        <h2 className="mb-0 fw-bold" style={{
                                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                            WebkitBackgroundClip: 'text',
                                            WebkitTextFillColor: 'transparent',
                                            backgroundClip: 'text',
                                            animation: 'textGlow 2s ease-in-out infinite alternate'
                                        }}>
                                            User Management Dashboard
                                        </h2>
                                        <small className="text-muted">Manage your application users</small>
                                    </div>
                                    <Button
                                        variant="outline-danger"
                                        onClick={logout}
                                        className="d-flex align-items-center"
                                        style={{
                                            borderRadius: '12px',
                                            transition: 'all 0.3s ease',
                                            border: '2px solid #ef4444'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.target.style.transform = 'translateY(-2px)';
                                            e.target.style.boxShadow = '0 8px 25px rgba(239, 68, 68, 0.3)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.target.style.transform = 'translateY(0)';
                                            e.target.style.boxShadow = 'none';
                                        }}
                                    >
                                        <i className="bi bi-box-arrow-right me-2"></i>
                                        Logout
                                    </Button>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>

                    {/* Statistics Cards */}
                    <Row className="mb-4 justify-content-center">
                        <Col xs={12} md={10} lg={8} xl={6}>
                            <Row>
                                {[
                                    { icon: 'bi-people-fill', value: totalUsers, label: 'Total Users', delay: '0.2s' },
                                    { icon: 'bi-person-plus-fill', value: users.length, label: 'Current Page', delay: '0.4s' },
                                    { icon: 'bi-graph-up', value: totalPages, label: 'Total Pages', delay: '0.6s' }
                                ].map((stat, index) => (
                                    <Col xs={12} sm={4} key={index} className="mb-3">
                                        <Card
                                            className={`stats-card h-100 ${isLoaded ? 'fade-in' : ''}`}
                                            style={{
                                                background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(20, 184, 166, 0.1) 100%)',
                                                border: '1px solid rgba(99, 102, 241, 0.2)',
                                                backdropFilter: 'blur(10px)',
                                                transform: isLoaded ? 'translateY(0)' : 'translateY(30px)',
                                                opacity: isLoaded ? 1 : 0,
                                                transition: `all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${stat.delay}`,
                                                cursor: 'pointer'
                                            }}
                                            onMouseEnter={(e) => {
                                                e.target.style.transform = 'translateY(-5px) scale(1.02)';
                                                e.target.style.boxShadow = '0 12px 40px rgba(99, 102, 241, 0.2)';
                                            }}
                                            onMouseLeave={(e) => {
                                                e.target.style.transform = 'translateY(0) scale(1)';
                                                e.target.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.1)';
                                            }}
                                        >
                                            <Card.Body className="text-center p-4">
                                                <div className="display-4 mb-2" style={{
                                                    background: 'linear-gradient(135deg, #6366f1, #14b8a6)',
                                                    WebkitBackgroundClip: 'text',
                                                    WebkitTextFillColor: 'transparent',
                                                    backgroundClip: 'text',
                                                    fontSize: '2.5rem',
                                                    fontWeight: '700'
                                                }}>
                                                    <i className={`bi ${stat.icon} me-2`}></i>
                                                    {stat.value}
                                                </div>
                                                <Card.Title style={{ color: '#6366f1', fontWeight: '600', marginBottom: '0.5rem' }}>
                                                    {stat.label}
                                                </Card.Title>
                                            </Card.Body>
                                        </Card>
                                    </Col>
                                ))}
                            </Row>
                        </Col>
                    </Row>

                    {/* Search and Add User */}
                    <Row className="mb-4 justify-content-center">
                        <Col xs={12} md={10} lg={8} xl={6}>
                            <Card
                                className={`shadow-lg border-0 ${isLoaded ? 'fade-in' : ''}`}
                                style={{
                                    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.9) 100%)',
                                    backdropFilter: 'blur(20px)',
                                    border: '1px solid rgba(255, 255, 255, 0.2)',
                                    transform: isLoaded ? 'translateY(0)' : 'translateY(30px)',
                                    opacity: isLoaded ? 1 : 0,
                                    transition: 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.8s'
                                }}
                            >
                                <Card.Body className="p-4">
                                    <Row className="align-items-center">
                                        <Col xs={12} md={8} lg={6} className="mb-3 mb-md-0">
                                            <InputGroup>
                                                <InputGroup.Text style={{
                                                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                                    color: 'white',
                                                    border: 'none',
                                                    borderRadius: '12px 0 0 12px'
                                                }}>
                                                    <i className="bi bi-search"></i>
                                                </InputGroup.Text>
                                                <Form.Control
                                                    type="text"
                                                    placeholder="Search by name or email..."
                                                    value={search}
                                                    onChange={(e) => setSearch(e.target.value)}
                                                    style={{
                                                        borderRadius: '0 12px 12px 0',
                                                        border: 'none',
                                                        transition: 'all 0.3s ease',
                                                        boxShadow: '0 2px 4px rgba(102, 126, 234, 0.1)'
                                                    }}
                                                    onFocus={(e) => {
                                                        e.target.style.boxShadow = '0 4px 8px rgba(102, 126, 234, 0.2)';
                                                    }}
                                                    onBlur={(e) => {
                                                        e.target.style.boxShadow = '0 2px 4px rgba(102, 126, 234, 0.1)';
                                                    }}
                                                />
                                            </InputGroup>
                                        </Col>
                                        <Col xs={12} md={4} lg={6} className="text-start text-md-end">
                                            <Button
                                                variant="primary"
                                                onClick={() => openModal()}
                                                className="d-flex align-items-center justify-content-center ms-auto w-100 w-md-auto"
                                                style={{
                                                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                                    border: 'none',
                                                    borderRadius: '12px',
                                                    padding: '12px 24px',
                                                    fontSize: '1rem',
                                                    fontWeight: '600',
                                                    transition: 'all 0.3s ease',
                                                    position: 'relative',
                                                    overflow: 'hidden'
                                                }}
                                                onMouseEnter={(e) => {
                                                    e.target.style.transform = 'translateY(-2px)';
                                                    e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.4)';
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.target.style.transform = 'translateY(0)';
                                                    e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.2)';
                                                }}
                                            >
                                                <i className="bi bi-plus-circle me-2"></i>
                                                Add New User
                                            </Button>
                                        </Col>
                                    </Row>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>

                    {/* Users Table */}
                    <Row className="mb-4 justify-content-center">
                        <Col xs={12} md={10} lg={8} xl={6}>
                            <Card
                                className={`shadow-lg border-0 ${isLoaded ? 'fade-in' : ''}`}
                                style={{
                                    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.9) 100%)',
                                    backdropFilter: 'blur(20px)',
                                    border: '1px solid rgba(255, 255, 255, 0.2)',
                                    transform: isLoaded ? 'translateY(0)' : 'translateY(30px)',
                                    opacity: isLoaded ? 1 : 0,
                                    transition: 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) 1s'
                                }}
                            >
                                <Card.Body className="p-0">
                                    <div className="table-responsive">
                                        <Table striped hover className="mb-0">
                                            <thead style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
                                                <tr>
                                                    <th
                                                        onClick={() => handleSort('id')}
                                                        style={{
                                                            cursor:'pointer',
                                                            border: 'none',
                                                            padding: '16px',
                                                            fontWeight: '600'
                                                        }}
                                                        className="fw-semibold"
                                                    >
                                                        <i className="bi bi-hash me-1"></i>ID <i className="bi bi-chevron-expand ms-1"></i>
                                                    </th>
                                                    <th
                                                        onClick={() => handleSort('name')}
                                                        style={{
                                                            cursor:'pointer',
                                                            border: 'none',
                                                            padding: '16px',
                                                            fontWeight: '600'
                                                        }}
                                                        className="fw-semibold"
                                                    >
                                                        <i className="bi bi-person me-1"></i>Name <i className="bi bi-chevron-expand ms-1"></i>
                                                    </th>
                                                    <th
                                                        onClick={() => handleSort('email')}
                                                        style={{
                                                            cursor:'pointer',
                                                            border: 'none',
                                                            padding: '16px',
                                                            fontWeight: '600'
                                                        }}
                                                        className="fw-semibold"
                                                    >
                                                        <i className="bi bi-envelope me-1"></i>Email <i className="bi bi-chevron-expand ms-1"></i>
                                                    </th>
                                                    <th
                                                        style={{
                                                            border: 'none',
                                                            padding: '16px',
                                                            fontWeight: '600'
                                                        }}
                                                        className="fw-semibold"
                                                    >
                                                        <i className="bi bi-gear me-1"></i>Actions
                                                    </th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {users.map((u, index) => (
                                                    <tr
                                                        key={u.id}
                                                        style={{
                                                            animation: `fadeInUp 0.6s ease-out ${1.2 + index * 0.1}s both`,
                                                            transition: 'all 0.3s ease'
                                                        }}
                                                        onMouseEnter={(e) => {
                                                            e.target.style.backgroundColor = 'rgba(102, 126, 234, 0.05)';
                                                            e.target.style.transform = 'scale(1.01)';
                                                        }}
                                                        onMouseLeave={(e) => {
                                                            e.target.style.backgroundColor = '';
                                                            e.target.style.transform = 'scale(1)';
                                                        }}
                                                    >
                                                        <td style={{ padding: '16px', verticalAlign: 'middle' }}>
                                                            <Badge
                                                                bg="primary"
                                                                className="fs-6"
                                                                style={{
                                                                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                                                    border: 'none',
                                                                    fontSize: '0.9rem',
                                                                    padding: '6px 12px'
                                                                }}
                                                            >
                                                                #{u.id}
                                                            </Badge>
                                                        </td>
                                                        <td className="fw-medium" style={{ padding: '16px', verticalAlign: 'middle' }}>
                                                            <i className="bi bi-person-circle me-2 text-primary"></i>
                                                            {u.name}
                                                        </td>
                                                        <td style={{ padding: '16px', verticalAlign: 'middle' }}>
                                                            <i className="bi bi-envelope me-2 text-secondary"></i>
                                                            {u.email}
                                                        </td>
                                                        <td style={{ padding: '16px', verticalAlign: 'middle' }}>
                                                            <div className="d-flex gap-2 justify-content-center">
                                                                <Button
                                                                    variant="primary"
                                                                    size="sm"
                                                                    className="d-inline-flex align-items-center justify-content-center"
                                                                    onClick={() => openModal(u)}
                                                                    style={{
                                                                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                                                        border: 'none',
                                                                        borderRadius: '10px',
                                                                        padding: '8px 16px',
                                                                        fontSize: '0.85rem',
                                                                        fontWeight: '600',
                                                                        transition: 'all 0.3s ease',
                                                                        minWidth: '80px',
                                                                        position: 'relative',
                                                                        overflow: 'hidden'
                                                                    }}
                                                                    onMouseEnter={(e) => {
                                                                        e.target.style.transform = 'translateY(-2px) scale(1.05)';
                                                                        e.target.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.4)';
                                                                    }}
                                                                    onMouseLeave={(e) => {
                                                                        e.target.style.transform = 'translateY(0) scale(1)';
                                                                        e.target.style.boxShadow = '0 2px 10px rgba(102, 126, 234, 0.2)';
                                                                    }}
                                                                >
                                                                    <i className="bi bi-pencil-square me-1"></i>
                                                                    Edit
                                                                </Button>
                                                                <Button
                                                                    variant="danger"
                                                                    size="sm"
                                                                    className="d-inline-flex align-items-center justify-content-center"
                                                                    onClick={() => handleDelete(u.id)}
                                                                    style={{
                                                                        background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%)',
                                                                        border: 'none',
                                                                        borderRadius: '10px',
                                                                        padding: '8px 16px',
                                                                        fontSize: '0.85rem',
                                                                        fontWeight: '600',
                                                                        transition: 'all 0.3s ease',
                                                                        minWidth: '80px',
                                                                        position: 'relative',
                                                                        overflow: 'hidden'
                                                                    }}
                                                                    onMouseEnter={(e) => {
                                                                        e.target.style.transform = 'translateY(-2px) scale(1.05)';
                                                                        e.target.style.boxShadow = '0 6px 20px rgba(239, 68, 68, 0.4)';
                                                                    }}
                                                                    onMouseLeave={(e) => {
                                                                        e.target.style.transform = 'translateY(0) scale(1)';
                                                                        e.target.style.boxShadow = '0 2px 10px rgba(239, 68, 68, 0.2)';
                                                                    }}
                                                                >
                                                                    <i className="bi bi-trash me-1"></i>
                                                                    Delete
                                                                </Button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                                {users.length === 0 && (
                                                    <tr>
                                                        <td colSpan="4" className="text-center py-5">
                                                            <div className="empty-state" style={{ animation: 'fadeInUp 1s ease-out 1.5s both' }}>
                                                                <i className="bi bi-people display-1 text-muted mb-3" style={{ opacity: 0.5 }}></i>
                                                                <h4 className="text-muted mb-2">No users found</h4>
                                                                <p className="text-muted mb-3">Try adjusting your search or add a new user to get started.</p>
                                                                <Button
                                                                    variant="primary"
                                                                    onClick={() => openModal()}
                                                                    style={{
                                                                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                                                        border: 'none',
                                                                        borderRadius: '12px',
                                                                        padding: '12px 24px'
                                                                    }}
                                                                >
                                                                    <i className="bi bi-plus-circle me-2"></i>
                                                                    Add Your First User
                                                                </Button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </Table>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <Row className="justify-content-center">
                            <Col xs={12} md={10} lg={8} xl={6}>
                                <Card
                                    className={`shadow-lg border-0 ${isLoaded ? 'fade-in' : ''}`}
                                    style={{
                                        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.9) 100%)',
                                        backdropFilter: 'blur(20px)',
                                        border: '1px solid rgba(255, 255, 255, 0.2)',
                                        transform: isLoaded ? 'translateY(0)' : 'translateY(30px)',
                                        opacity: isLoaded ? 1 : 0,
                                        transition: 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) 1.4s'
                                    }}
                                >
                                    <Card.Body className="d-flex flex-column flex-sm-row justify-content-between align-items-center py-4 gap-3">
                                        <div className="text-muted text-center text-sm-start">
                                            Showing page <strong>{page}</strong> of <strong>{totalPages}</strong>
                                            <span className="ms-2">({users.length} users)</span>
                                        </div>
                                        <Pagination className="mb-0">
                                            <Pagination.Prev
                                                disabled={page <= 1}
                                                onClick={() => setPage(page - 1)}
                                                style={{
                                                    borderRadius: '8px',
                                                    border: '2px solid #667eea',
                                                    transition: 'all 0.3s ease'
                                                }}
                                                onMouseEnter={(e) => {
                                                    e.target.style.transform = 'translateY(-2px)';
                                                    e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.3)';
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.target.style.transform = 'translateY(0)';
                                                    e.target.style.boxShadow = 'none';
                                                }}
                                            />
                                            {[...Array(Math.min(totalPages, 5))].map((_, index) => {
                                                const pageNum = Math.max(1, Math.min(totalPages - 4, page - 2)) + index;
                                                if (pageNum > totalPages) return null;
                                                return (
                                                    <Pagination.Item
                                                        key={pageNum}
                                                        active={pageNum === page}
                                                        onClick={() => setPage(pageNum)}
                                                        style={{
                                                            borderRadius: '8px',
                                                            transition: 'all 0.3s ease',
                                                            background: pageNum === page ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '',
                                                            border: pageNum === page ? 'none' : '2px solid #667eea'
                                                        }}
                                                        onMouseEnter={(e) => {
                                                            if (pageNum !== page) {
                                                                e.target.style.transform = 'translateY(-2px)';
                                                                e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.3)';
                                                            }
                                                        }}
                                                        onMouseLeave={(e) => {
                                                            if (pageNum !== page) {
                                                                e.target.style.transform = 'translateY(0)';
                                                                e.target.style.boxShadow = 'none';
                                                            }
                                                        }}
                                                    >
                                                        {pageNum}
                                                    </Pagination.Item>
                                                );
                                            })}
                                            <Pagination.Next
                                                disabled={page >= totalPages}
                                                onClick={() => setPage(page + 1)}
                                                style={{
                                                    borderRadius: '8px',
                                                    border: '2px solid #667eea',
                                                    transition: 'all 0.3s ease'
                                                }}
                                                onMouseEnter={(e) => {
                                                    e.target.style.transform = 'translateY(-2px)';
                                                    e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.3)';
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.target.style.transform = 'translateY(0)';
                                                    e.target.style.boxShadow = 'none';
                                                }}
                                            />
                                        </Pagination>
                                    </Card.Body>
                                </Card>
                            </Col>
                        </Row>
                    )}

                    {/* Create/Edit Modal */}
                    <Modal show={showModal} onHide={() => setShowModal(false)} centered size="lg">
                        <Modal.Header
                            closeButton
                            className="bg-light border-0"
                            style={{
                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                color: 'white',
                                borderRadius: '15px 15px 0 0'
                            }}
                        >
                            <Modal.Title className="d-flex align-items-center">
                                <div className="bg-white rounded-circle p-2 me-3">
                                    <i className={`bi ${isEdit ? 'bi-pencil-square' : 'bi-plus-circle'} text-primary fs-4`}></i>
                                </div>
                                <div>
                                    <h5 className="mb-0 text-white">{isEdit ? 'Edit User' : 'Add New User'}</h5>
                                    <small className="text-white-50">{isEdit ? 'Update user information' : 'Create a new user account'}</small>
                                </div>
                            </Modal.Title>
                        </Modal.Header>
                        <Form onSubmit={handleSave}>
                            <Modal.Body style={{ padding: '2rem' }}>
                                <Form.Group className="mb-4">
                                    <Form.Label className="fw-semibold" style={{ color: '#667eea' }}>Full Name</Form.Label>
                                    <Form.Control
                                        type="text"
                                        placeholder="Enter full name"
                                        required
                                        value={formData.name}
                                        onChange={e => setFormData({...formData, name: e.target.value})}
                                        style={{
                                            borderRadius: '12px',
                                            border: 'none',
                                            padding: '12px 16px',
                                            transition: 'all 0.3s ease',
                                            boxShadow: '0 2px 4px rgba(102, 126, 234, 0.1)',
                                            background: 'rgba(255, 255, 255, 0.9)'
                                        }}
                                        onFocus={(e) => {
                                            e.target.style.boxShadow = '0 4px 8px rgba(102, 126, 234, 0.2)';
                                        }}
                                        onBlur={(e) => {
                                            e.target.style.boxShadow = '0 2px 4px rgba(102, 126, 234, 0.1)';
                                        }}
                                    />
                                </Form.Group>
                                <Form.Group className="mb-4">
                                    <Form.Label className="fw-semibold" style={{ color: '#667eea' }}>Email Address</Form.Label>
                                    <Form.Control
                                        type="email"
                                        placeholder="Enter email address"
                                        required
                                        value={formData.email}
                                        onChange={e => setFormData({...formData, email: e.target.value})}
                                        style={{
                                            borderRadius: '12px',
                                            border: 'none',
                                            padding: '12px 16px',
                                            transition: 'all 0.3s ease',
                                            boxShadow: '0 2px 4px rgba(102, 126, 234, 0.1)',
                                            background: 'rgba(255, 255, 255, 0.9)'
                                        }}
                                        onFocus={(e) => {
                                            e.target.style.boxShadow = '0 4px 8px rgba(102, 126, 234, 0.2)';
                                        }}
                                        onBlur={(e) => {
                                            e.target.style.boxShadow = '0 2px 4px rgba(102, 126, 234, 0.1)';
                                        }}
                                    />
                                </Form.Group>
                                <Form.Group className="mb-4">
                                    <Form.Label className="fw-semibold" style={{ color: '#667eea' }}>
                                        Password {isEdit && <small className="text-muted">(leave blank to keep current)</small>}
                                    </Form.Label>
                                    <Form.Control
                                        type="password"
                                        placeholder={isEdit ? "Leave blank to keep current password" : "Enter password"}
                                        required={!isEdit}
                                        value={formData.password}
                                        onChange={e => setFormData({...formData, password: e.target.value})}
                                        style={{
                                            borderRadius: '12px',
                                            border: 'none',
                                            padding: '12px 16px',
                                            transition: 'all 0.3s ease',
                                            boxShadow: '0 2px 4px rgba(102, 126, 234, 0.1)',
                                            background: 'rgba(255, 255, 255, 0.9)'
                                        }}
                                        onFocus={(e) => {
                                            e.target.style.boxShadow = '0 4px 8px rgba(102, 126, 234, 0.2)';
                                        }}
                                        onBlur={(e) => {
                                            e.target.style.boxShadow = '0 2px 4px rgba(102, 126, 234, 0.1)';
                                        }}
                                    />
                                </Form.Group>
                            </Modal.Body>
                            <Modal.Footer
                                className="bg-light border-0"
                                style={{
                                    borderRadius: '0 0 15px 15px',
                                    padding: '1.5rem 2rem'
                                }}
                            >
                                <Button
                                    variant="outline-secondary"
                                    onClick={() => setShowModal(false)}
                                    style={{
                                        borderRadius: '10px',
                                        border: '2px solid #6c757d',
                                        transition: 'all 0.3s ease'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.target.style.transform = 'translateY(-2px)';
                                        e.target.style.boxShadow = '0 4px 15px rgba(108, 117, 125, 0.3)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.style.transform = 'translateY(0)';
                                        e.target.style.boxShadow = 'none';
                                    }}
                                >
                                    <i className="bi bi-x-circle me-2"></i>
                                    Cancel
                                </Button>
                                <Button
                                    variant="primary"
                                    type="submit"
                                    className="d-flex align-items-center"
                                    disabled={isSubmitting}
                                    style={{
                                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                        border: 'none',
                                        borderRadius: '10px',
                                        padding: '10px 24px',
                                        transition: 'all 0.3s ease'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.target.style.transform = 'translateY(-2px)';
                                        e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.4)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.style.transform = 'translateY(0)';
                                        e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.2)';
                                    }}
                                >
                                    {isSubmitting ? (
                                        <>
                                            <i className="bi bi-arrow-repeat me-2 spinning"></i>
                                            {isEdit ? 'Updating...' : 'Creating...'}
                                        </>
                                    ) : (
                                        <>
                                            <i className="bi bi-check-circle me-2"></i>
                                            {isEdit ? 'Update User' : 'Create User'}
                                        </>
                                    )}
                                </Button>
                            </Modal.Footer>
                        </Form>
                    </Modal>
                </Container>
            </Container>

            <style jsx>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0px) rotate(0deg); }
                    50% { transform: translateY(-20px) rotate(180deg); }
                }

                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes textGlow {
                    from { filter: brightness(1); }
                    to { filter: brightness(1.2); }
                }

                .fade-in {
                    animation: fadeInUp 1s ease-out;
                }

                .spinning {
                    animation: spin 1s linear infinite;
                }

                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    );
};
export default Dashboard;