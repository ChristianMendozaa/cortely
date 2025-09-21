-- Seed data for the SaaS platform
-- This script creates initial data for testing the application

-- Create sample users
INSERT INTO users (id, name, email, avatar, nickname, created_at, updated_at) VALUES
('user-1', 'María González', 'maria@example.com', '/diverse-avatars.png', 'maria-gonzalez', '2024-01-15T10:00:00Z', '2024-01-15T10:00:00Z'),
('user-2', 'Carlos Rodríguez', 'carlos@example.com', '/diverse-avatars.png', 'carlos-rodriguez', '2024-01-20T14:30:00Z', '2024-01-20T14:30:00Z'),
('user-3', 'Ana Martínez', 'ana@example.com', '/diverse-avatars.png', 'ana-martinez', '2024-02-01T09:15:00Z', '2024-02-01T09:15:00Z');

-- Create sample sites
INSERT INTO sites (id, owner_id, nickname, template, status, data, created_at, updated_at) VALUES
('site-1', 'user-1', 'restaurante-maria', 'mei-hoff-v1', 'published', 
'{"name": "Restaurante María", "description": "Comida casera y deliciosa en el corazón de la ciudad", "whatsapp": "+52 555 123 4567", "social": {"instagram": "@restaurante_maria", "facebook": "restaurantemaria", "twitter": ""}, "content": {"hero": {"title": "Bienvenido a Restaurante María", "subtitle": "Comida casera y deliciosa en el corazón de la ciudad", "ctaText": "Hacer Reservación", "ctaWhatsapp": "+52 555 123 4567"}, "about": {"title": "Nuestra Historia", "content": "Desde 1995, Restaurante María ha sido el lugar favorito de las familias para disfrutar de auténtica comida casera. Nuestras recetas tradicionales y el ambiente acogedor nos convierten en tu segunda casa."}, "services": {"title": "Nuestro Menú", "items": [{"id": "1", "title": "Comida Corrida", "description": "Menú completo con sopa, guisado, arroz y postre", "price": "$85"}, {"id": "2", "title": "Platillos a la Carta", "description": "Especialidades de la casa preparadas al momento", "price": "$120"}]}, "contact": {"title": "Visítanos", "whatsapp": "+52 555 123 4567", "email": "maria@example.com"}}}',
'2024-01-15T11:00:00Z', '2024-01-15T11:00:00Z'),

('site-2', 'user-2', 'taller-carlos', 'mei-hoff-v1', 'draft',
'{"name": "Taller Mecánico Carlos", "description": "Servicio automotriz profesional y confiable", "whatsapp": "+52 555 987 6543", "social": {"instagram": "@taller_carlos", "facebook": "tallercarlos", "twitter": ""}, "content": {"hero": {"title": "Taller Mecánico Carlos", "subtitle": "Servicio automotriz profesional y confiable", "ctaText": "Solicitar Cotización", "ctaWhatsapp": "+52 555 987 6543"}, "about": {"title": "Experiencia y Confianza", "content": "Con más de 20 años de experiencia en el sector automotriz, ofrecemos servicios de calidad para mantener tu vehículo en perfectas condiciones."}, "services": {"title": "Nuestros Servicios", "items": [{"id": "1", "title": "Mantenimiento Preventivo", "description": "Cambio de aceite, filtros y revisión general", "price": "$450"}, {"id": "2", "title": "Reparaciones Mayores", "description": "Motor, transmisión y sistemas eléctricos", "price": "Cotización"}]}, "contact": {"title": "Contáctanos", "whatsapp": "+52 555 987 6543", "email": "carlos@example.com"}}}',
'2024-01-20T15:00:00Z', '2024-01-20T15:00:00Z');

-- Create sample subscriptions
INSERT INTO subscriptions (id, user_id, plan, status, trial_ends_at, created_at, updated_at) VALUES
('sub-1', 'user-1', 'page+chatbot', 'active', NULL, '2024-01-15T10:00:00Z', '2024-01-15T10:00:00Z'),
('sub-2', 'user-2', 'page', 'trial', '2024-02-15T23:59:59Z', '2024-02-08T14:30:00Z', '2024-02-08T14:30:00Z'),
('sub-3', 'user-3', 'page', 'trial', '2024-02-20T23:59:59Z', '2024-02-13T09:15:00Z', '2024-02-13T09:15:00Z');

-- Create sample events for analytics
INSERT INTO events (id, site_id, type, timestamp, payload) VALUES
('event-1', 'site-1', 'view', '2024-02-10T10:30:00Z', '{"ip": "192.168.1.1", "userAgent": "Mozilla/5.0"}'),
('event-2', 'site-1', 'view', '2024-02-10T14:15:00Z', '{"ip": "192.168.1.2", "userAgent": "Mozilla/5.0"}'),
('event-3', 'site-1', 'whatsapp_click', '2024-02-10T14:20:00Z', '{"ip": "192.168.1.2", "button": "hero_cta"}'),
('event-4', 'site-1', 'view', '2024-02-11T09:45:00Z', '{"ip": "192.168.1.3", "userAgent": "Mozilla/5.0"}'),
('event-5', 'site-1', 'view', '2024-02-11T16:30:00Z', '{"ip": "192.168.1.4", "userAgent": "Mozilla/5.0"}'),
('event-6', 'site-1', 'whatsapp_click', '2024-02-11T16:35:00Z', '{"ip": "192.168.1.4", "button": "contact_whatsapp"}'),
('event-7', 'site-2', 'view', '2024-02-12T11:00:00Z', '{"ip": "192.168.1.5", "userAgent": "Mozilla/5.0"}');
