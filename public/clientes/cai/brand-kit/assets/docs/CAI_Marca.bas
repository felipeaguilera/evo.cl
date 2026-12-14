Attribute VB_Name = "CAI_Marca"
'==============================================================================
' CAI_Marca  -  CAi Electronica brand layer for Excel (brand kit release 1b)
'   Import once per workbook (Alt+F11 > File > Import). Every macro that paints
'   cells, shapes or forms uses these constants instead of writing RGB by hand.
'
'   CAI_AplicarTema         theme colors + Arial, so new charts/slicers/pivots
'                           are born on-brand. Run once.
'   CAI_CrearEstiloTabla    creates the "CAi" table style. Run once.
'   CAI_CrearBoton          adds a button with its role style and press effect.
'   CAI_EstiloBoton         restyles an existing shape to a role.
'   CAI_Pulsar              OnAction wrapper: presses the button, runs the
'                           macro, releases it (even if the macro fails).
'   CAI_PintarEstado        paints a cell as a status chip (OK, reparos...).
'   CAI_PintarTramo         paints a cell by aging bucket (Vigente ... 91+).
'==============================================================================
Option Explicit

' ---- Colors (VBA Long = R + G*256 + B*65536) ---------------------------------
Public Const CAI_PETROLEO As Long = 4471310   ' RGB(14,58,68) #0E3A44  brand: titles, table headers, navigation buttons
Public Const CAI_PETROLEO_2 As Long = 7959122   ' RGB(82,114,121) #527279  secondary text, captions, metadata line
Public Const CAI_PETROLEO_3 As Long = 14999766  ' RGB(214,224,228) #D6E0E4  totals row, borders, pressed white button
Public Const CAI_PAPEL As Long = 16381425  ' RGB(241,245,249) #F1F5F9  light panels, KPI card background, input cells
Public Const CAI_VERDE As Long = 6988055   ' RGB(23,161,106) #17A16A  brand dots, "Vigente", chart accent
Public Const CAI_VERDE_TEXTO As Long = 5603346   ' RGB(18,128,85) #128055  green text on light; "Enviar" buttons
Public Const CAI_AZUL As Long = 11887647  ' RGB(31,100,181) #1F64B5  "Actualizar" buttons; chart highlight
Public Const CAI_ROJO As Long = 1975987   ' RGB(179,38,30) #B3261E  "Limpiar/borrar" buttons; overdue; 91+ days
Public Const CAI_AMBAR As Long = 1811161   ' RGB(217,162,27) #D9A21B  1-30 days; chart series 4
Public Const CAI_NARANJO As Long = 1997529   ' RGB(217,122,30) #D97A1E  31-60 days
Public Const CAI_TERRACOTA As Long = 2053321   ' RGB(201,84,31) #C9541F  61-90 days
Public Const CAI_CIRUELA As Long = 10902138  ' RGB(122,90,166) #7A5AA6  chart series 5
Public Const CAI_GRIS_PETROLEO As Long = 11314314  ' RGB(138,164,172) #8AA4AC  chart series 6
Public Const CAI_TEXTO As Long = 2696481   ' RGB(33,37,41) #212529  body text in cells
Public Const CAI_OK_FONDO As Long = 15528931  ' RGB(227,243,236) #E3F3EC  status OK fill
Public Const CAI_OK_TEXTO As Long = 5603346   ' RGB(18,128,85) #128055  status OK text
Public Const CAI_REPAROS_FONDO As Long = 13497343  ' RGB(255,243,205) #FFF3CD  status warning fill
Public Const CAI_REPAROS_TEXTO As Long = 21114     ' RGB(122,82,0) #7A5200  status warning text
Public Const CAI_PENDIENTE_FONDO As Long = 15723750  ' RGB(230,236,239) #E6ECEF  status pending fill
Public Const CAI_PENDIENTE_TEXTO As Long = 6380094   ' RGB(62,90,97) #3E5A61  status pending text
Public Const CAI_ERROR_FONDO As Long = 14342136  ' RGB(248,215,218) #F8D7DA  status error fill
Public Const CAI_ERROR_TEXTO As Long = 1580428   ' RGB(140,29,24) #8C1D18  status error text
Public Const CAI_BLANCO As Long = 16777215  ' RGB(255,255,255) #FFFFFF

' ---- Button roles -------------------------------------------------------------
Public Enum CAI_Rol
    caiActualizar = 1   ' blue    : refresh, bring data, recalculate (main action)
    caiEnviar = 2       ' green   : send, export, generate output
    caiLimpiar = 3      ' red     : clear filters, delete, reset
    caiNavegar = 4      ' outline : go to another sheet, back to start
    caiSecundario = 5   ' blue outline: sort, filter, minor tools
End Enum

Public Const CAI_FUENTE As String = "Arial"

' ---- Theme --------------------------------------------------------------------
Public Sub CAI_AplicarTema(Optional ByVal wb As Workbook)
    If wb Is Nothing Then Set wb = ThisWorkbook
    With wb.Theme.ThemeColorScheme
        .Colors(msoThemeDark2).RGB = CAI_PETROLEO
        .Colors(msoThemeLight2).RGB = CAI_PAPEL
        .Colors(msoThemeAccent1).RGB = CAI_PETROLEO
        .Colors(msoThemeAccent2).RGB = CAI_AZUL
        .Colors(msoThemeAccent3).RGB = CAI_VERDE
        .Colors(msoThemeAccent4).RGB = CAI_AMBAR
        .Colors(msoThemeAccent5).RGB = CAI_CIRUELA
        .Colors(msoThemeAccent6).RGB = CAI_GRIS_PETROLEO
        .Colors(msoThemeHyperlink).RGB = CAI_AZUL
        .Colors(msoThemeFollowedHyperlink).RGB = CAI_PETROLEO_2
    End With
    With wb.Theme.ThemeFontScheme
        .MajorFont(msoThemeLatin).Name = CAI_FUENTE
        .MinorFont(msoThemeLatin).Name = CAI_FUENTE
    End With
End Sub

' ---- Table style "CAi" ----------------------------------------------------------
Public Sub CAI_CrearEstiloTabla(Optional ByVal wb As Workbook)
    Dim ts As TableStyle
    If wb Is Nothing Then Set wb = ThisWorkbook
    On Error Resume Next
    Set ts = wb.TableStyles("CAi")
    On Error GoTo 0
    If ts Is Nothing Then Set ts = wb.TableStyles.Add("CAi")
    With ts.TableStyleElements(xlHeaderRow)
        .Interior.Color = CAI_PETROLEO
        .Font.Color = CAI_BLANCO
        .Font.Bold = True
    End With
    With ts.TableStyleElements(xlRowStripe1)
        .Interior.Color = CAI_PAPEL
    End With
    With ts.TableStyleElements(xlTotalRow)
        .Interior.Color = CAI_PETROLEO_3
        .Font.Color = CAI_PETROLEO
        .Font.Bold = True
        .Borders(xlEdgeTop).Color = CAI_PETROLEO
        .Borders(xlEdgeTop).Weight = xlMedium
    End With
End Sub

' ---- Buttons ----------------------------------------------------------------------
' Example: CAI_CrearBoton ActiveSheet, "btnActualizarClientes", "Actualizar clientes", _
'                         "CAI020_TraeClientes", caiActualizar, Range("A1").Left, 6
Public Function CAI_CrearBoton(ByVal ws As Worksheet, ByVal nombre As String, ByVal texto As String, _
        ByVal macro As String, ByVal rol As CAI_Rol, ByVal x As Single, ByVal y As Single, _
        Optional ByVal ancho As Single = 0) As Shape
    Dim sh As Shape
    On Error Resume Next
    ws.Shapes(nombre).Delete
    On Error GoTo 0
    If ancho = 0 Then ancho = 30 + Len(texto) * 6.2
    Set sh = ws.Shapes.AddShape(msoShapeRoundedRectangle, x, y, ancho, 26)
    sh.Name = nombre
    sh.TextFrame2.TextRange.Text = texto
    sh.OnAction = "'CAI_Pulsar """ & macro & """'"
    sh.Placement = xlFreeFloating
    CAI_EstiloBoton sh, rol
    Set CAI_CrearBoton = sh
End Function

Public Sub CAI_EstiloBoton(ByVal sh As Shape, ByVal rol As CAI_Rol)
    Dim fondo As Long, letra As Long, borde As Long
    Select Case rol
        Case caiActualizar: fondo = CAI_AZUL: letra = CAI_BLANCO: borde = -1
        Case caiEnviar:     fondo = CAI_VERDE_TEXTO: letra = CAI_BLANCO: borde = -1
        Case caiLimpiar:    fondo = CAI_ROJO: letra = CAI_BLANCO: borde = -1
        Case caiNavegar:    fondo = CAI_BLANCO: letra = CAI_PETROLEO: borde = CAI_PETROLEO
        Case caiSecundario: fondo = CAI_BLANCO: letra = CAI_AZUL: borde = CAI_AZUL
    End Select
    With sh
        .Adjustments.Item(1) = 0.15
        .Fill.Visible = msoTrue: .Fill.Solid: .Fill.ForeColor.RGB = fondo: .Fill.Transparency = 0
        If borde = -1 Then
            .Line.Visible = msoFalse
        Else
            .Line.Visible = msoTrue: .Line.ForeColor.RGB = borde: .Line.Weight = 1.25
        End If
        .ThreeD.BevelTopType = msoBevelNone
        With .Shadow
            .Visible = msoTrue: .ForeColor.RGB = RGB(0, 0, 0)
            .OffsetX = 0: .OffsetY = 1.5: .Blur = 3: .Transparency = 0.7
        End With
        With .TextFrame2
            .VerticalAnchor = msoAnchorMiddle
            .MarginLeft = 8: .MarginRight = 8: .MarginTop = 0: .MarginBottom = 0
            .WordWrap = msoFalse
            With .TextRange
                .ParagraphFormat.Alignment = msoAlignCenter
                .Font.Name = CAI_FUENTE: .Font.Size = 10: .Font.Bold = msoTrue
                .Font.Fill.ForeColor.RGB = letra
            End With
        End With
        .AlternativeText = ""
    End With
End Sub

' OnAction of every button:  'CAI_Pulsar "NombreDeLaMacro"'
Public Sub CAI_Pulsar(ByVal macro As String)
    Dim sh As Shape, nroErr As Long, txtErr As String
    On Error Resume Next
    Set sh = ActiveSheet.Shapes(CStr(Application.Caller))
    On Error GoTo 0
    If Not sh Is Nothing Then CAI_Presionar sh, True: DoEvents
    On Error Resume Next
    Application.Run macro
    nroErr = Err.Number: txtErr = Err.Description
    On Error GoTo 0
    If Not sh Is Nothing Then CAI_Presionar sh, False
    If nroErr <> 0 Then MsgBox "Error en " & macro & ":" & vbCrLf & vbCrLf & txtErr, vbCritical, "CAi Electronica"
End Sub

' Pressed = darker fill, no shadow, 1 pt lower. Original color kept in AlternativeText.
Public Sub CAI_Presionar(ByVal sh As Shape, ByVal abajo As Boolean)
    Dim original As Long
    On Error Resume Next
    If abajo Then
        If Left$(sh.AlternativeText, 11) = "presionado|" Then Exit Sub
        original = sh.Fill.ForeColor.RGB
        sh.AlternativeText = "presionado|" & CStr(original)
        If original = CAI_BLANCO Then sh.Fill.ForeColor.RGB = CAI_PETROLEO_3 Else sh.Fill.ForeColor.RGB = Oscurecer(original, 0.78)
        sh.Shadow.Visible = msoFalse
        sh.Top = sh.Top + 1
    Else
        If Left$(sh.AlternativeText, 11) <> "presionado|" Then Exit Sub
        sh.Fill.ForeColor.RGB = CLng(Mid$(sh.AlternativeText, 12))
        sh.Shadow.Visible = msoTrue
        sh.Top = sh.Top - 1
        sh.AlternativeText = ""
    End If
End Sub

Private Function Oscurecer(ByVal c As Long, ByVal f As Double) As Long
    Oscurecer = RGB(CLng((c Mod 256) * f), CLng(((c \ 256) Mod 256) * f), CLng(((c \ 65536) Mod 256) * f))
End Function

' ---- Status and aging chips ----------------------------------------------------------
' estado: "OK" | "REPAROS" | "PENDIENTE" | "ERROR"
Public Sub CAI_PintarEstado(ByVal c As Range, ByVal estado As String)
    Dim f As Long, t As Long
    Select Case UCase$(estado)
        Case "OK":        f = CAI_OK_FONDO: t = CAI_OK_TEXTO
        Case "REPAROS":   f = CAI_REPAROS_FONDO: t = CAI_REPAROS_TEXTO
        Case "PENDIENTE": f = CAI_PENDIENTE_FONDO: t = CAI_PENDIENTE_TEXTO
        Case Else:        f = CAI_ERROR_FONDO: t = CAI_ERROR_TEXTO
    End Select
    c.Interior.Color = f: c.Font.Color = t: c.Font.Bold = True
    c.HorizontalAlignment = xlCenter
End Sub

' tramo: "Vigente" | "1-30" | "31-60" | "61-90" | "91 y mas" (or days as a number)
Public Function CAI_ColorTramo(ByVal tramo As Variant) As Long
    Dim d As Double
    If IsNumeric(tramo) Then
        d = CDbl(tramo)
    ElseIf InStr(1, tramo, "Vigente", vbTextCompare) > 0 Then
        d = 0
    Else
        d = Val(tramo)
        If d = 0 Then d = 1
    End If
    Select Case d
        Case Is <= 0: CAI_ColorTramo = CAI_VERDE
        Case Is <= 30: CAI_ColorTramo = CAI_AMBAR
        Case Is <= 60: CAI_ColorTramo = CAI_NARANJO
        Case Is <= 90: CAI_ColorTramo = CAI_TERRACOTA
        Case Else: CAI_ColorTramo = CAI_ROJO
    End Select
End Function

Public Sub CAI_PintarTramo(ByVal c As Range, ByVal tramo As Variant)
    c.Interior.Color = CAI_ColorTramo(tramo)
    c.Font.Color = CAI_BLANCO: c.Font.Bold = True
    c.HorizontalAlignment = xlCenter
End Sub
