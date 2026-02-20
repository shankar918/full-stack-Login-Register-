import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Form, Button, Card, Alert, Container, Row, Col } from 'react-bootstrap';
import api from '../api';

const Login = () => {
    const [form, setForm] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isLoaded, setIsLoaded] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        // Trigger fade-in animation on component mount
        setIsLoaded(true);
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const { data } = await api.post('/auth/login', form);
            localStorage.setItem('token', data.token);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Animated background elements */}
            <div style={{
                position: 'absolute',
                top: '10%',
                left: '10%',
                width: '200px',
                height: '200px',
                background: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '50%',
                animation: 'float 6s ease-in-out infinite'
            }}></div>
            <div style={{
                position: 'absolute',
                bottom: '10%',
                right: '10%',
                width: '150px',
                height: '150px',
                background: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '50%',
                animation: 'float 8s ease-in-out infinite reverse'
            }}></div>
            <div style={{
                position: 'absolute',
                top: '50%',
                right: '20%',
                width: '100px',
                height: '100px',
                background: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '50%',
                animation: 'float 7s ease-in-out infinite'
            }}></div>

            <Container className="d-flex justify-content-center align-items-center min-vh-100" style={{ position: 'relative', zIndex: 1 }}>
                <Row className="w-100" style={{ maxWidth: '450px' }}>
                    <Col>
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
                            <Card.Body className="p-5">
                                <div className="text-center mb-4">
                                    <h2
                                        className="fw-bold"
                                        style={{
                                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                            WebkitBackgroundClip: 'text',
                                            WebkitTextFillColor: 'transparent',
                                            backgroundClip: 'text',
                                            animation: 'textGlow 2s ease-in-out infinite alternate'
                                        }}
                                    >
                                        Welcome Back
                                    </h2>
                                    <p className="text-muted" style={{ animation: 'fadeInUp 1s ease-out 0.3s both' }}>
                                        Sign in to your account
                                    </p>
                                </div>
                                {error && (
                                    <Alert
                                        variant="danger"
                                        className="mb-3"
                                        style={{
                                            animation: 'slideIn 0.5s ease-out',
                                            borderRadius: '10px',
                                            border: 'none',
                                            background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%)',
                                            color: 'white'
                                        }}
                                    >
                                        {error}
                                    </Alert>
                                )}
                                <Form onSubmit={handleSubmit}>
                                    <Form.Group className="mb-3" style={{ animation: 'fadeInUp 1s ease-out 0.5s both' }}>
                                        <Form.Label className="fw-semibold" style={{ color: '#667eea' }}>Email Address</Form.Label>
                                        <Form.Control
                                            type="email"
                                            placeholder="Enter your email"
                                            value={form.email}
                                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                                            required
                                            className="form-control-lg"
                                            style={{
                                                borderRadius: '12px',
                                                border: '2px solid rgba(102, 126, 234, 0.2)',
                                                transition: 'all 0.3s ease',
                                                background: 'rgba(255, 255, 255, 0.8)'
                                            }}
                                            onFocus={(e) => e.target.style.borderColor = '#667eea'}
                                            onBlur={(e) => e.target.style.borderColor = 'rgba(102, 126, 234, 0.2)'}
                                        />
                                    </Form.Group>
                                    <Form.Group className="mb-4" style={{ animation: 'fadeInUp 1s ease-out 0.7s both' }}>
                                        <Form.Label className="fw-semibold" style={{ color: '#667eea' }}>Password</Form.Label>
                                        <Form.Control
                                            type="password"
                                            placeholder="Enter your password"
                                            value={form.password}
                                            onChange={(e) => setForm({ ...form, password: e.target.value })}
                                            required
                                            className="form-control-lg"
                                            style={{
                                                borderRadius: '12px',
                                                border: '2px solid rgba(102, 126, 234, 0.2)',
                                                transition: 'all 0.3s ease',
                                                background: 'rgba(255, 255, 255, 0.8)'
                                            }}
                                            onFocus={(e) => e.target.style.borderColor = '#667eea'}
                                            onBlur={(e) => e.target.style.borderColor = 'rgba(102, 126, 234, 0.2)'}
                                        />
                                    </Form.Group>
                                    <Button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-100 mb-3 fw-bold"
                                        style={{
                                            animation: 'fadeInUp 1s ease-out 0.9s both',
                                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                            border: 'none',
                                            borderRadius: '12px',
                                            padding: '12px',
                                            fontSize: '1.1rem',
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
                                        {isSubmitting ? (
                                            <>
                                                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                                Signing In...
                                            </>
                                        ) : (
                                            'Sign In'
                                        )}
                                    </Button>
                                </Form>
                                <div className="text-center" style={{ animation: 'fadeInUp 1s ease-out 1.1s both' }}>
                                    <span className="text-muted">Don't have an account? </span>
                                    <Link
                                        to="/register"
                                        className="text-decoration-none fw-semibold"
                                        style={{
                                            color: '#667eea',
                                            transition: 'all 0.3s ease'
                                        }}
                                        onMouseEnter={(e) => e.target.style.color = '#764ba2'}
                                        onMouseLeave={(e) => e.target.style.color = '#667eea'}
                                    >
                                        Sign up here
                                    </Link>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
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

                @keyframes slideIn {
                    from {
                        opacity: 0;
                        transform: translateX(-100%);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }

                .fade-in {
                    animation: fadeInUp 1s ease-out;
                }
            `}</style>
        </div>
    );
};

export default Login;