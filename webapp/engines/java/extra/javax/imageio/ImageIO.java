package javax.imageio;

import java.awt.*;
import java.awt.image.BufferedImage;
import java.io.*;

public class ImageIO {
    public static BufferedImage read(File f) throws IOException { if (!f.canRead()) throw new IIOException("Can't read input file!"); return new BufferedImage(f.getPath()); }
}
