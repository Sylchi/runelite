import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ObjExporter } from './ObjExporter.js';
import { File } from '../../../../../tools/runtime/java/io/File.js';
import { FileWriter } from '../../../../../tools/runtime/java/io/FileWriter.js';
import { PrintWriter } from '../../../../../tools/runtime/java/io/PrintWriter.js';
import { Files } from '../../../../../tools/runtime/java/nio/file/Files.js';
import { StoreLocation } from '../StoreLocation.js';
import { TextureManager } from '../TextureManager.js';
import { ModelDefinition } from '../definitions/ModelDefinition.js';
import { ModelLoader } from '../definitions/loaders/ModelLoader.js';
import { Store } from '../fs/Store.js';

export class ObjExporterTest {
  static __clinitDone = false;
  static __clinit() {
    if (ObjExporterTest.__clinitDone) return;
    ObjExporterTest.__clinitDone = true;
  }

  testExport() {
    {
      const store = new Store(StoreLocation.LOCATION);
      try {
        store.load();
        let tm = new TextureManager(store);
        tm.load();
        let loader = new ModelLoader();
        let model = loader.load(9638, Files.readAllBytes(new File("D:\\rs\\07\\cache\\models\\9638.model").toPath()));
        let exporter = new ObjExporter(tm, model);
        {
          const objWriter = new PrintWriter(new FileWriter(new File("D:\\rs\\07\\temp\\9638.obj")));
          const mtlWriter = new PrintWriter(new FileWriter(new File("D:\\rs\\07\\temp\\9638.mtl")));
          try {
            exporter.export_(objWriter, mtlWriter);
          }
          finally
          {
            objWriter.close();
            mtlWriter.close();
          }
        }
      }
      finally
      {
        store.close();
      }
    }
  }

}

