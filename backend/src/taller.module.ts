import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Museo } from './museos/entities/museo.entity';
import { Pieza } from './piezas/entities/pieza.entity';
import { CrearListarController } from './piezas/crear-listar/controller';
import { CrearListarService } from './piezas/crear-listar/service';
import { CrearListarRepository } from './piezas/crear-listar/repository';
import { EliminarController } from './piezas/eliminar/controller';
import { EliminarService } from './piezas/eliminar/service';
import { EliminarRepository } from './piezas/eliminar/repository';
import { ModificarAntiguedadAniosController } from './piezas/modificar-antiguedad-anios/controller';
import { ModificarAntiguedadAniosService } from './piezas/modificar-antiguedad-anios/service';
import { ModificarAntiguedadAniosRepository } from './piezas/modificar-antiguedad-anios/repository';
import { TrasladarController } from './piezas/trasladar/controller';
import { TrasladarService } from './piezas/trasladar/service';
import { TrasladarRepository } from './piezas/trasladar/repository';
import { ConsultarMuseoController } from './museos/consultar/controller';
import { ConsultarMuseoService } from './museos/consultar/service';
import { ConsultarMuseoRepository } from './museos/consultar/repository';

@Module({
  imports: [TypeOrmModule.forFeature([Museo, Pieza])],
  controllers: [CrearListarController, EliminarController, ModificarAntiguedadAniosController, TrasladarController, ConsultarMuseoController],
  providers: [CrearListarService, EliminarService, ModificarAntiguedadAniosService, TrasladarService, ConsultarMuseoService, CrearListarRepository, EliminarRepository, ModificarAntiguedadAniosRepository, TrasladarRepository, ConsultarMuseoRepository]
})
export class TallerModule {}