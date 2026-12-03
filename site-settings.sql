ALTER TABLE site_settings ADD COLUMN photo_snow INTEGER NOT NULL DEFAULT 1 CHECK (photo_snow IN (0,1));
ALTER TABLE site_settings ADD COLUMN garland INTEGER NOT NULL DEFAULT 1 CHECK (garland IN (0,1));
ALTER TABLE site_settings ADD COLUMN greeting INTEGER NOT NULL DEFAULT 1 CHECK (greeting IN (0,1));
UPDATE site_settings SET photo_snow = decorations, garland = decorations, greeting = decorations;
