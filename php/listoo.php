<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Resultado del Registro</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="stylees.css">
    <link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap" rel="stylesheet">

</head>
<body class="bg-blue-50/50 min-h-screen flex items-center justify-center p-6">

    <div class="bg-white shadow-2xl rounded-lg border border-blue-100 max-w-2xl w-full p-8 md:p-12">
        <div class="border-b-4 border-lime-700 pb-4 mb-8 text-center">
            <h1 class="texto-videojuego text-3xl font-bold text-gray-800">Datos Registrados</h1>
            
        </div>

        

        <?php
        if($_POST){
            $nombre = $_POST["name"];
            $apellido = $_POST["apellido"];
            $telefono = $_POST["email"];
            $password = $_POST["password"];
            $fecha_nacimiento = $_POST["fecha_nacimiento"];
            $observacion = $_POST["observacion"];
            
            
            echo "<div class='overflow-hidden border border-gray-200 rounded-lg'>";
            echo "<table class='min-w-full divide-y divide-gray-200'>";
            echo "<thead class='bg-gray-50'>";
            echo "<tr>";
            echo "<th class='px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider'>Campo</th>";
            echo "<th class='px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider'>Información Registrada</th>";
            echo "</tr>";
            echo "</thead>";
            echo "<tbody class='bg-white divide-y divide-gray-200'>";

            $datos = [
                "Dueño" => $nombre,
                "Nombre Therian" => $apellido,
                "Raza" => $telefono,
                "Password" => str_repeat("*", strlen($password)),
                "Fecha de Nacimiento" => $fecha_nacimiento,
                "Observacion" => $observacion,
            ];

            foreach($datos as $label => $val) {
                echo "<tr>";
                echo "<td class='texto-videojuego px-6 py-4 whitespace-nowrap text-blue-950 bg-gray-50/50'>$label</td>";
                echo "<td class='px-6 py-4 whitespace-nowrap text-sm text-gray-600 font-medium'>$val</td>";
                echo "</tr>";
            }      
            
            echo "</tbody>";
            echo "</table>";
            echo "</div>";
        }
        ?>

        <div style="text-align: center; margin-top: 40px;">
            <a href="../temples/index.html" class="btn-main">Volver al inicio</a>
        </div>
    </div>

</body>
</html>