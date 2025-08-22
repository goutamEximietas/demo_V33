-- Warehouse Tasks Table Definition
CREATE TABLE IF NOT EXISTS warehouse_tasks (
    task_id SERIAL PRIMARY KEY,
    task_type VARCHAR(100) NOT NULL,
    order_id INT,
    item_id INT,
    assigned_to INT,
    status VARCHAR(50) NOT NULL,
    priority INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    started_at TIMESTAMP WITH TIME ZONE,
    completed_at TIMESTAMP WITH TIME ZONE
);

-- Indexes
CREATE INDEX idx_warehouse_tasks_order_id ON warehouse_tasks(order_id);
CREATE INDEX idx_warehouse_tasks_item_id ON warehouse_tasks(item_id);
CREATE INDEX idx_warehouse_tasks_assigned_to ON warehouse_tasks(assigned_to);
CREATE INDEX idx_warehouse_tasks_status ON warehouse_tasks(status);

-- Foreign Key Constraints
ALTER TABLE warehouse_tasks
ADD CONSTRAINT fk_warehouse_tasks_orders FOREIGN KEY (order_id) REFERENCES orders(order_id) ON DELETE SET NULL;

ALTER TABLE warehouse_tasks
ADD CONSTRAINT fk_warehouse_tasks_inventory FOREIGN KEY (item_id) REFERENCES inventory(item_id) ON DELETE SET NULL;

-- Assuming a warehouse_staff table exists
ALTER TABLE warehouse_tasks
ADD CONSTRAINT fk_warehouse_tasks_staff FOREIGN KEY (assigned_to) REFERENCES warehouse_staff(staff_id) ON DELETE SET NULL;
