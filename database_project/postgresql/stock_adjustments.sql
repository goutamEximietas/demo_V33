-- Stock Adjustments Table Definition
CREATE TABLE IF NOT EXISTS stock_adjustments (
    adjustment_id SERIAL PRIMARY KEY,
    item_id INT NOT NULL,
    adjustment_type VARCHAR(50) NOT NULL,
    quantity INT NOT NULL,
    reason TEXT,
    adjusted_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_stock_adjustments_item_id ON stock_adjustments(item_id);
CREATE INDEX idx_stock_adjustments_adjusted_at ON stock_adjustments(adjusted_at);

-- Foreign Key Constraints
ALTER TABLE stock_adjustments
ADD CONSTRAINT fk_stock_adjustments_inventory FOREIGN KEY (item_id) REFERENCES inventory(item_id) ON DELETE CASCADE;
