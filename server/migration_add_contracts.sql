USE options_tracker;

ALTER TABLE trades
ADD COLUMN quantity INT DEFAULT 1,
ADD COLUMN close_price DECIMAL(10, 2),
ADD COLUMN close_date DATE;
