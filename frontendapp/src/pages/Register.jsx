import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Form, Button, Card, Alert, Container, Row, Col } from 'react-bootstrap';
import api from '../api';

const Register = () => {
    const [form, setForm] = useState({ name: '', email: '', password: '' });
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError('');
        try {
            await api.post('/auth/register', form);
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Container className="d-flex justify-content-center align-items-center min-vh-100">
            <Row className="w-100" style={{ maxWidth: '500px' }}>
                <Col>
                    <Card className="shadow-lg border-0" style={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(10px)' }}>
                        <Card.Body className="p-5">
                            <div className="text-center mb-4">
                                <div className="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '80px', height: '80px' }}>
                                    <i className="bi bi-person-plus-fill text-white display-6"></i>
                                </div>
                                <h2 className="fw-bold text-primary mb-2">Create Account</h2>
                                <p className="text-muted mb-0">Join us and start your journey</p>
                            </div>
                            
                            {error && (
                                <Alert variant="danger" className="mb-4 border-0" style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', color: '#dc3545' }}>
                                    <i className="bi bi-exclamation-triangle-fill me-2"></i>
                                    {error}
                                </Alert>
                            )}
                            
                            <Form onSubmit={handleSubmit}>
                                <Form.Group className="mb-4">
                                    <Form.Label className="fw-semibold text-primary mb-2">
                                        <i className="bi bi-person me-2"></i>Full Name
                                    </Form.Label>
                                    <Form.Control 
                                        type="text" 
                                        placeholder="Enter your full name" 
                                        value={form.name}
                                        onChange={(e) => setForm({ ...form, name: e.target.value })} 
                                        required 
                                        className="form-control-lg"
                                        style={{ borderRadius: '10px', border: '2px solid transparent' }}
                                    />
                                </Form.Group>
                                
                                <Form.Group className="mb-4">
                                    <Form.Label className="fw-semibold text-primary mb-2">
                                        <i className="bi bi-envelope me-2"></i>Email Address
                                    </Form.Label>
                                    <Form.Control 
                                        type="email" 
                                        placeholder="Enter your email address" 
                                        value={form.email}
                                        onChange={(e) => setForm({ ...form, email: e.target.value })} 
                                        required 
                                        className="form-control-lg"
                                        style={{ borderRadius: '10px', border: '2px solid transparent' }}
                                    />
                                </Form.Group>
                                
                                <Form.Group className="mb-4">
                                    <Form.Label className="fw-semibold text-primary mb-2">
                                        <i className="bi bi-lock me-2"></i>Password
                                    </Form.Label>
                                    <Form.Control 
                                        type="password" 
                                        placeholder="Create a strong password" 
                                        value={form.password}
                                        onChange={(e) => setForm({ ...form, password: e.target.value })} 
                                        required 
                                        className="form-control-lg"
                                        style={{ borderRadius: '10px', border: '2px solid transparent' }}
                                    />
                                </Form.Group>
                                
                                <Button 
                                    type="submit" 
                                    variant="primary" 
                                    size="lg" 
                                    className="w-100 mb-4 fw-bold d-flex align-items-center justify-content-center" 
                                    disabled={isSubmitting}
                                    style={{ borderRadius: '10px', padding: '12px' }}
                                >
                                    {isSubmitting ? (
                                        <>
                                            <i className="bi bi-arrow-repeat me-2 spinning"></i>
                                            Creating Account...
                                        </>
                                    ) : (
                                        <>
                                            <i className="bi bi-person-plus me-2"></i>
                                            Create Account
                                        </>
                                    )}
                                </Button>
                            </Form>
                            
                            <div className="text-center">
                                <span className="text-muted">Already have an account? </span>
                                <Link to="/" className="text-decoration-none fw-semibold text-primary">
                                    Sign in here
                                </Link>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};
export default Register;