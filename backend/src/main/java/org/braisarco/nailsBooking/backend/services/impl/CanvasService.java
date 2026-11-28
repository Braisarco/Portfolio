package org.braisarco.nailsBooking.backend.services.impl;

import org.springframework.stereotype.Service;

@Service
public class CanvasService {
    public static final int SIZE = 1000;
    public static final int PALETTE_SIZE = 32;

    private final byte[] pixels = new byte[SIZE * SIZE];

    public synchronized byte[] snapshot() {
        return pixels.clone();
    }

    public synchronized void set(int x, int y, int color) {
        pixels[y * SIZE + x] = (byte) color;
    }
}