TRUNCATE TABLE orders RESTART IDENTITY CASCADE;
TRUNCATE TABLE customers RESTART IDENTITY CASCADE;

INSERT INTO customers (id, name, email, created_at) VALUES
  ('9bd9b4d8-1b6c-4dbf-b16a-57d20a870001', 'Maya Chen', 'maya.chen@atlasretail.com', NOW() - INTERVAL '28 days'),
  ('9bd9b4d8-1b6c-4dbf-b16a-57d20a870002', 'Liam Brooks', 'liam.brooks@northpeak.io', NOW() - INTERVAL '25 days'),
  ('9bd9b4d8-1b6c-4dbf-b16a-57d20a870003', 'Sofia Patel', 'sofia.patel@lumenlab.co', NOW() - INTERVAL '22 days'),
  ('9bd9b4d8-1b6c-4dbf-b16a-57d20a870004', 'Noah Kim', 'noah.kim@granitemart.com', NOW() - INTERVAL '20 days'),
  ('9bd9b4d8-1b6c-4dbf-b16a-57d20a870005', 'Ava Romero', 'ava.romero@dockline.net', NOW() - INTERVAL '16 days'),
  ('9bd9b4d8-1b6c-4dbf-b16a-57d20a870006', 'Ethan Scott', 'ethan.scott@harborworks.io', NOW() - INTERVAL '14 days'),
  ('9bd9b4d8-1b6c-4dbf-b16a-57d20a870007', 'Isla Nguyen', 'isla.nguyen@arcadiafoods.com', NOW() - INTERVAL '11 days'),
  ('9bd9b4d8-1b6c-4dbf-b16a-57d20a870008', 'Lucas Hall', 'lucas.hall@brightcart.ai', NOW() - INTERVAL '9 days'),
  ('9bd9b4d8-1b6c-4dbf-b16a-57d20a870009', 'Mila Davis', 'mila.davis@keystonelogix.com', NOW() - INTERVAL '6 days'),
  ('9bd9b4d8-1b6c-4dbf-b16a-57d20a870010', 'James Rivera', 'james.rivera@shoreline.agency', NOW() - INTERVAL '3 days');

INSERT INTO orders (id, customer_id, status, total_amount, created_at) VALUES
  ('08f86cd0-6dd0-47c3-80a8-0f908bb20001', '9bd9b4d8-1b6c-4dbf-b16a-57d20a870001', 'paid', 420.00, NOW() - INTERVAL '29 days'),
  ('08f86cd0-6dd0-47c3-80a8-0f908bb20002', '9bd9b4d8-1b6c-4dbf-b16a-57d20a870002', 'shipped', 185.50, NOW() - INTERVAL '27 days'),
  ('08f86cd0-6dd0-47c3-80a8-0f908bb20003', '9bd9b4d8-1b6c-4dbf-b16a-57d20a870003', 'paid', 960.25, NOW() - INTERVAL '26 days'),
  ('08f86cd0-6dd0-47c3-80a8-0f908bb20004', '9bd9b4d8-1b6c-4dbf-b16a-57d20a870004', 'processing', 112.75, NOW() - INTERVAL '24 days'),
  ('08f86cd0-6dd0-47c3-80a8-0f908bb20005', '9bd9b4d8-1b6c-4dbf-b16a-57d20a870005', 'paid', 230.40, NOW() - INTERVAL '23 days'),
  ('08f86cd0-6dd0-47c3-80a8-0f908bb20006', '9bd9b4d8-1b6c-4dbf-b16a-57d20a870006', 'shipped', 675.00, NOW() - INTERVAL '21 days'),
  ('08f86cd0-6dd0-47c3-80a8-0f908bb20007', '9bd9b4d8-1b6c-4dbf-b16a-57d20a870007', 'paid', 154.90, NOW() - INTERVAL '19 days'),
  ('08f86cd0-6dd0-47c3-80a8-0f908bb20008', '9bd9b4d8-1b6c-4dbf-b16a-57d20a870008', 'cancelled', 89.00, NOW() - INTERVAL '18 days'),
  ('08f86cd0-6dd0-47c3-80a8-0f908bb20009', '9bd9b4d8-1b6c-4dbf-b16a-57d20a870009', 'paid', 510.35, NOW() - INTERVAL '16 days'),
  ('08f86cd0-6dd0-47c3-80a8-0f908bb20010', '9bd9b4d8-1b6c-4dbf-b16a-57d20a870010', 'processing', 76.40, NOW() - INTERVAL '15 days'),
  ('08f86cd0-6dd0-47c3-80a8-0f908bb20011', '9bd9b4d8-1b6c-4dbf-b16a-57d20a870001', 'paid', 320.00, NOW() - INTERVAL '13 days'),
  ('08f86cd0-6dd0-47c3-80a8-0f908bb20012', '9bd9b4d8-1b6c-4dbf-b16a-57d20a870002', 'paid', 845.60, NOW() - INTERVAL '12 days'),
  ('08f86cd0-6dd0-47c3-80a8-0f908bb20013', '9bd9b4d8-1b6c-4dbf-b16a-57d20a870003', 'shipped', 190.90, NOW() - INTERVAL '10 days'),
  ('08f86cd0-6dd0-47c3-80a8-0f908bb20014', '9bd9b4d8-1b6c-4dbf-b16a-57d20a870004', 'paid', 255.80, NOW() - INTERVAL '8 days'),
  ('08f86cd0-6dd0-47c3-80a8-0f908bb20015', '9bd9b4d8-1b6c-4dbf-b16a-57d20a870005', 'processing', 134.45, NOW() - INTERVAL '7 days'),
  ('08f86cd0-6dd0-47c3-80a8-0f908bb20016', '9bd9b4d8-1b6c-4dbf-b16a-57d20a870006', 'paid', 405.15, NOW() - INTERVAL '6 days'),
  ('08f86cd0-6dd0-47c3-80a8-0f908bb20017', '9bd9b4d8-1b6c-4dbf-b16a-57d20a870007', 'shipped', 218.75, NOW() - INTERVAL '5 days'),
  ('08f86cd0-6dd0-47c3-80a8-0f908bb20018', '9bd9b4d8-1b6c-4dbf-b16a-57d20a870008', 'paid', 990.00, NOW() - INTERVAL '4 days'),
  ('08f86cd0-6dd0-47c3-80a8-0f908bb20019', '9bd9b4d8-1b6c-4dbf-b16a-57d20a870009', 'paid', 145.25, NOW() - INTERVAL '2 days'),
  ('08f86cd0-6dd0-47c3-80a8-0f908bb20020', '9bd9b4d8-1b6c-4dbf-b16a-57d20a870010', 'paid', 612.10, NOW() - INTERVAL '1 days');

