<!DOCTYPE html>
<html lang="pt-BR">

<head>
    <meta charset="utf-8">
    <title>{{ $title }}</title>
    <style>
        {!! file_get_contents(resource_path('css/report.css')) !!}
    </style>
</head>

<body>
    <sethtmlpagefooter name="paginator" value="on" />

    <table class="header">
        <th></th>
        <tr>
            <td class="header-title">
                <h1>{{ $title }}</h1>
            </td>
            <td class="header-date">Gerado em: {{ $generate_date }}</td>
        </tr>
    </table>

    <table>
        <thead>
            <tr>
                <th>Data da Visita</th>
                <th>Nome</th>
                <th>Idade</th>
                <th>Telefone</th>
                <th>E-mail</th>
                <th>Origem</th>
            </tr>
        </thead>
        <tbody>
            @forelse ($visitors as $visitor)
            <tr>
                <td>{{ $visitor->visit_date->format("d/m/Y") }}</td>
                <td>{{ $visitor->name }}</td>
                <td>{{ $visitor->age }}</td>
                <td>{{ $visitor->phone }}</td>
                <td>{{ $visitor->email }}</td>
                <td>{{ $visitor->referral_source_label }}</td>
            </tr>
            @empty
            <tr>
                <td colspan="6">Nenhum visitante encontrado.</td>
            </tr>
            @endforelse
        </tbody>
    </table>
    <htmlpagefooter name="paginator">
        <div class="footer">
            Página {PAGENO} de {nbpg}
        </div>
    </htmlpagefooter>
</body>

</html>
